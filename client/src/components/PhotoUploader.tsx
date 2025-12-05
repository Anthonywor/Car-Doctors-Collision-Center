import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Camera, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PhotoUploaderProps {
  maxFiles?: number;
  maxFileSize?: number;
  onImagesChange: (imageUrls: string[]) => void;
  disabled?: boolean;
}

export function PhotoUploader({
  maxFiles = 5,
  maxFileSize = 8 * 1024 * 1024,
  onImagesChange,
  disabled = false,
}: PhotoUploaderProps) {
  const [images, setImages] = useState<string[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) return;
    
    if (images.length + files.length > maxFiles) {
      toast({
        title: "Too many files",
        description: `You can only upload up to ${maxFiles} photos.`,
        variant: "destructive",
      });
      return;
    }

    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: `${file.name} is not an image file.`,
          variant: "destructive",
        });
        return false;
      }
      if (file.size > maxFileSize) {
        toast({
          title: "File too large",
          description: `${file.name} exceeds the ${maxFileSize / 1024 / 1024}MB limit.`,
          variant: "destructive",
        });
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    setUploading(true);

    try {
      const newPreviews: string[] = [];
      const newImages: string[] = [];

      for (const file of validFiles) {
        const preview = URL.createObjectURL(file);
        newPreviews.push(preview);

        const response = await fetch('/api/uploads/presign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!response.ok) {
          throw new Error('Failed to get upload URL');
        }

        const { uploadURL } = await response.json();

        const uploadResponse = await fetch(uploadURL, {
          method: 'PUT',
          body: file,
          headers: {
            'Content-Type': file.type,
          },
        });

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload file');
        }

        const url = new URL(uploadURL);
        const objectPath = `/objects${url.pathname.split('/uploads')[1]}`;
        newImages.push(objectPath);
      }

      const updatedPreviews = [...previews, ...newPreviews];
      const updatedImages = [...images, ...newImages];
      
      setPreviews(updatedPreviews);
      setImages(updatedImages);
      onImagesChange(updatedImages);

      toast({
        title: "Photos uploaded",
        description: `Successfully uploaded ${validFiles.length} photo(s).`,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload failed",
        description: "Failed to upload photos. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeImage = (index: number) => {
    const newPreviews = previews.filter((_, i) => i !== index);
    const newImages = images.filter((_, i) => i !== index);
    
    URL.revokeObjectURL(previews[index]);
    
    setPreviews(newPreviews);
    setImages(newImages);
    onImagesChange(newImages);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          disabled={disabled || uploading}
          data-testid="input-photos"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || uploading || images.length >= maxFiles}
          data-testid="button-add-photos"
        >
          {uploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Camera className="mr-2 h-4 w-4" />
              Add Photos ({images.length}/{maxFiles})
            </>
          )}
        </Button>
        <span className="text-xs text-muted-foreground">
          Upload up to {maxFiles} photos of the damage
        </span>
      </div>

      {previews.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {previews.map((preview, index) => (
            <div key={index} className="relative group">
              <img
                src={preview}
                alt={`Damage photo ${index + 1}`}
                className="w-20 h-20 object-cover rounded-md border"
                data-testid={`img-preview-${index}`}
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                disabled={disabled || uploading}
                data-testid={`button-remove-photo-${index}`}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
