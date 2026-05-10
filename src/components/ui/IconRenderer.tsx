import React from 'react';
import { 
  Code, 
  Search, 
  Share2, 
  PenTool, 
  Film, 
  Image as ImageIcon 
} from 'lucide-react';

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export const IconRenderer: React.FC<IconProps> = ({ name, size = 24, className }) => {
  switch (name) {
    case 'code': return <Code size={size} className={className} />;
    case 'search': return <Search size={size} className={className} />;
    case 'share-2': return <Share2 size={size} className={className} />;
    case 'pen-tool': return <PenTool size={size} className={className} />;
    case 'film': return <Film size={size} className={className} />;
    case 'image': return <ImageIcon size={size} className={className} />;
    default: return <Code size={size} className={className} />;
  }
};
