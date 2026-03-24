import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { X, Mail, Copy, Check, Trash2, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner';

export type AccessType = 'view' | 'edit' | 'admin';

export interface SharedUser {
  email: string;
  accessType: AccessType;
  addedAt: string;
}

interface ShareDialogProps {
  open: boolean;
  onClose: () => void;
  workspaceName: string;
  sharedUsers?: SharedUser[]; // Make optional
  onAddUser: (email: string, accessType: AccessType) => void;
  onUpdateAccess: (email: string, newAccessType: AccessType) => void;
  onRemoveUser: (email: string) => void;
  ownerEmail?: string;
}

const accessTypeLabels: Record<AccessType, string> = {
  view: 'Can view',
  edit: 'Can edit',
  admin: 'Admin',
};

const accessTypeDescriptions: Record<AccessType, string> = {
  view: 'Can view widgets and data',
  edit: 'Can edit widgets and pages',
  admin: 'Full control',
};

export function ShareDialog({
  open,
  onClose,
  workspaceName,
  sharedUsers = [], // Default to empty array
  onAddUser,
  onUpdateAccess,
  onRemoveUser,
  ownerEmail = 'you@company.com',
}: ShareDialogProps) {
  const [email, setEmail] = useState('');
  const [accessType, setAccessType] = useState<AccessType>('view');
  const [copied, setCopied] = useState(false);

  const handleAddUser = () => {
    if (!email.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // Check if user already has access
    if (sharedUsers.some(user => user.email.toLowerCase() === email.toLowerCase())) {
      toast.error('This user already has access');
      return;
    }

    onAddUser(email, accessType);
    setEmail('');
    setAccessType('view');
    toast.success(`Shared with ${email}`);
  };

  const handleCopyLink = async () => {
    // Generate a shareable link (in production, this would be a real URL)
    const shareLink = `https://arcana.workspace/share/${Date.now()}`;
    
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      toast.success('Link copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      // Fallback for environments where clipboard API is blocked
      // Silently try fallback method without logging
      try {
        const textArea = document.createElement('textarea');
        textArea.value = shareLink;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
          setCopied(true);
          toast.success('Link copied to clipboard');
          setTimeout(() => setCopied(false), 2000);
        } else {
          // If fallback also fails, show the link in a toast
          toast('Copy link: ' + shareLink, {
            duration: 5000,
          });
        }
      } catch (fallbackError) {
        // If all methods fail, show the link in a toast
        toast('Copy link: ' + shareLink, {
          duration: 5000,
        });
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddUser();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1a1a1a] border-gray-800 max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-white text-lg">Share "{workspaceName}"</DialogTitle>
          <DialogDescription className="text-gray-500 text-sm">
            Share this workspace with others by adding their email addresses.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Add People Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-[#0f0f0f] border-gray-700 pl-10 h-10 text-sm text-white placeholder:text-gray-500"
                />
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-10 bg-[#0f0f0f] border-gray-700 text-gray-300 hover:text-white hover:bg-[#2a2a2a] min-w-[120px] justify-between"
                  >
                    {accessTypeLabels[accessType]}
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end" 
                  className="w-[200px] bg-[#1a1a1a] border-gray-700"
                >
                  {(Object.keys(accessTypeLabels) as AccessType[]).map((type) => (
                    <DropdownMenuItem
                      key={type}
                      onClick={() => setAccessType(type)}
                      className="text-gray-300 hover:text-white focus:bg-[#2a2a2a] focus:text-white cursor-pointer"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm">{accessTypeLabels[type]}</span>
                        <span className="text-xs text-gray-500">{accessTypeDescriptions[type]}</span>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                onClick={handleAddUser}
                className="h-10 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Share
              </Button>
            </div>
          </div>

          {/* Copy Link Section */}
          <div className="flex items-center gap-2 pt-2 pb-4 border-b border-gray-800">
            <Button
              variant="outline"
              onClick={handleCopyLink}
              className="flex-1 h-10 bg-[#0f0f0f] border-gray-700 text-gray-300 hover:text-white hover:bg-[#2a2a2a] justify-start"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-green-500" />
                  Link copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy link
                </>
              )}
            </Button>
          </div>

          {/* People with Access */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-400">People with access</h3>
            
            {/* Owner */}
            <div className="flex items-center justify-between py-2 px-3 rounded bg-[#0f0f0f]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-medium">
                  {ownerEmail.charAt(0).toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-white">{ownerEmail}</span>
                  <span className="text-xs text-gray-500">Owner</span>
                </div>
              </div>
              <span className="text-xs text-gray-400">Owner</span>
            </div>

            {/* Shared Users */}
            {sharedUsers.length === 0 ? (
              <div className="py-6 text-center text-gray-500 text-sm">
                No one else has access yet
              </div>
            ) : (
              <div className="space-y-1 max-h-[240px] overflow-y-auto">
                {sharedUsers.map((user) => (
                  <div
                    key={user.email}
                    className="flex items-center justify-between py-2 px-3 rounded hover:bg-[#0f0f0f] group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white text-xs font-medium">
                        {user.email.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm text-white">{user.email}</span>
                        <span className="text-xs text-gray-500">
                          Added {new Date(user.addedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-xs text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
                          >
                            {accessTypeLabels[user.accessType]}
                            <ChevronDown className="w-3 h-3 ml-1" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent 
                          align="end" 
                          className="w-[200px] bg-[#1a1a1a] border-gray-700"
                        >
                          {(Object.keys(accessTypeLabels) as AccessType[]).map((type) => (
                            <DropdownMenuItem
                              key={type}
                              onClick={() => onUpdateAccess(user.email, type)}
                              className="text-gray-300 hover:text-white focus:bg-[#2a2a2a] focus:text-white cursor-pointer"
                            >
                              <div className="flex flex-col">
                                <span className="text-sm">{accessTypeLabels[type]}</span>
                                <span className="text-xs text-gray-500">
                                  {accessTypeDescriptions[type]}
                                </span>
                              </div>
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveUser(user.email)}
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-400 hover:bg-red-600/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-2 border-t border-gray-800">
          <Button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}