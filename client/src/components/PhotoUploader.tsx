import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Camera, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/language-context";

interface PhotoUploaderProps {
  maxFiles?: number;
  maxFileSize?: number;
  onImagesChange: (imageUrls: string[]) => void;
  disabled?: boolean;
  uploadedImages?: string[];
}

export function PhotoUploader({
  maxFiles = 5,
  maxFileSize = 8 * 1024 * 1024,
  onImagesChange,
  disabled = false,
  uploadedImages = [],
}: PhotoUploaderProps) {
  const { language } = useLanguage();
  const [images, setImages] = useState<string[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  
  // Reset internal state when parent clears uploadedImages
  useEffect(() => {
    if (uploadedImages.length === 0 && images.length > 0) {
      previews.forEach(preview => URL.revokeObjectURL(preview));
      setImages([]);
      setPreviews([]);
    }
  }, [uploadedImages]);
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
        const pathParts = url.pathname.split('/uploads/');
        const objectPath = pathParts[1] ? `/objects/uploads/${pathParts[1]}` : url.pathname;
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
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={disabled || uploading || images.length >= maxFiles}
        className="w-full border-2 border-dashed border-muted-foreground/30 rounded-lg p-6 hover:border-primary/50 hover:bg-muted/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        data-testid="button-add-photos"
      >
        <div className="flex flex-col items-center gap-2 text-center">
          {uploading ? (
            <>
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
              <span className="text-sm font-medium">
                {language === "es" ? "Subiendo fotos..." : "Uploading photos..."}
              </span>
            </>
          ) : (
            <>
              <Camera className="h-8 w-8 text-muted-foreground" />
              <span className="text-sm font-medium">
                {language === "es" ? "Haga clic para subir fotos del daño" : "Click to upload photos of the damage"}
              </span>
              <span className="text-xs text-muted-foreground">
                {language === "es" 
                  ? `${images.length}/${maxFiles} fotos añadidas (máx 8MB cada una)`
                  : `${images.length}/${maxFiles} photos added (max 8MB each)`
                }
              </span>
            </>
          )}
        </div>
      </button>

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
