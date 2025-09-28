import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Camera, Upload as UploadIcon, X, Video, Hash } from "lucide-react";

export default function Upload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [caption, setCaption] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState("");

  //todo: remove mock functionality
  const availableTags = [
    "photography", "nature", "travel", "food", "lifestyle", 
    "art", "fashion", "fitness", "music", "tech", "urban", 
    "portrait", "landscape", "street", "minimal", "vintage"
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      console.log(`File selected: ${file.name}`);
    }
  };

  const handleTagSelect = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else if (selectedTags.length < 5) {
      setSelectedTags([...selectedTags, tag]);
    }
    console.log(`Tag ${selectedTags.includes(tag) ? 'removed' : 'added'}: ${tag}`);
  };

  const handleAddCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.toLowerCase()) && selectedTags.length < 5) {
      setSelectedTags([...selectedTags, customTag.toLowerCase()]);
      setCustomTag("");
      console.log(`Custom tag added: ${customTag}`);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    
    console.log("Uploading post:", {
      file: selectedFile.name,
      caption,
      tags: selectedTags
    });
    
    // Reset form after upload
    setSelectedFile(null);
    setPreviewUrl("");
    setCaption("");
    setSelectedTags([]);
  };

  const removeFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl("");
    console.log("File removed");
  };

  return (
    <div className="max-w-md mx-auto pb-20">
      <div className="p-4 space-y-6">
        <div>
          <h1 className="text-xl font-semibold mb-2">Create Post</h1>
          <p className="text-sm text-muted-foreground">
            Share your moment and boost your ranking!
          </p>
        </div>

        {/* File upload */}
        <Card>
          <CardContent className="p-4">
            {!selectedFile ? (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover-elevate">
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                    data-testid="input-file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <UploadIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="font-medium mb-2">Upload photo or video</p>
                    <p className="text-sm text-muted-foreground">
                      Tap to select from your device
                    </p>
                  </label>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => console.log("Opening camera")}
                    data-testid="button-camera"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Camera
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => console.log("Opening video camera")}
                    data-testid="button-video"
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Video
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                    {selectedFile.type.startsWith('image/') ? (
                      <img 
                        src={previewUrl} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                        data-testid="img-upload-preview"
                      />
                    ) : (
                      <video 
                        src={previewUrl} 
                        className="w-full h-full object-cover"
                        controls
                        data-testid="video-upload-preview"
                      />
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/70"
                    onClick={removeFile}
                    data-testid="button-remove-file"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Caption */}
        {selectedFile && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Caption</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Write a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={3}
                className="resize-none"
                data-testid="textarea-caption"
              />
              <p className="text-xs text-muted-foreground mt-2">
                {caption.length}/500 characters
              </p>
            </CardContent>
          </Card>
        )}

        {/* Tags */}
        {selectedFile && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tags (Choose up to 5)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Selected tags */}
              {selectedTags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedTags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="default"
                      className="cursor-pointer"
                      onClick={() => handleTagSelect(tag)}
                      data-testid={`badge-selected-tag-${tag}`}
                    >
                      #{tag}
                      <X className="w-3 h-3 ml-1" />
                    </Badge>
                  ))}
                </div>
              )}

              {/* Add custom tag */}
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Add custom tag"
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomTag()}
                    className="pl-10"
                    disabled={selectedTags.length >= 5}
                    data-testid="input-custom-tag"
                  />
                </div>
                <Button 
                  variant="outline"
                  onClick={handleAddCustomTag}
                  disabled={!customTag.trim() || selectedTags.length >= 5}
                  data-testid="button-add-tag"
                >
                  Add
                </Button>
              </div>

              {/* Available tags */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Popular tags:</Label>
                <div className="flex flex-wrap gap-2">
                  {availableTags.filter(tag => !selectedTags.includes(tag)).slice(0, 10).map((tag) => (
                    <Badge 
                      key={tag}
                      variant="secondary"
                      className="cursor-pointer"
                      onClick={() => handleTagSelect(tag)}
                      data-testid={`badge-available-tag-${tag}`}
                    >
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upload button */}
        {selectedFile && (
          <Button 
            className="w-full" 
            size="lg"
            onClick={handleUpload}
            disabled={!caption.trim()}
            data-testid="button-upload-post"
          >
            <UploadIcon className="w-4 h-4 mr-2" />
            Share Post
          </Button>
        )}
      </div>
    </div>
  );
}