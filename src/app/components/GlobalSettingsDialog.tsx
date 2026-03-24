import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { TrendingUp, BarChart3, Building2 } from 'lucide-react';

interface GlobalSettingsDialogProps {
  open: boolean;
  onClose: () => void;
  requiredSettings: string[];
  templateName: string;
  onConfirm: (settings: Record<string, string>) => void;
}

// Quick options for different setting types
const QUICK_OPTIONS: Record<string, string[]> = {
  security: [
    'AAPL - Apple Inc.',
    'MSFT - Microsoft Corp.',
    'GOOGL - Alphabet Inc.',
    'AMZN - Amazon.com Inc.',
    'TSLA - Tesla Inc.',
    'META - Meta Platforms',
    'NVDA - NVIDIA Corp.',
    'JPM - JPMorgan Chase',
    'V - Visa Inc.',
    'WMT - Walmart Inc.',
  ],
  benchmark: [
    'SPY - S&P 500',
    'QQQ - NASDAQ 100',
    'DIA - Dow Jones Industrial',
    'IWM - Russell 2000',
    'VTI - Total Stock Market',
    'VEA - FTSE Developed Markets',
  ],
  index: [
    'SPX - S&P 500',
    'NDX - NASDAQ 100',
    'DJI - Dow Jones',
    'RUT - Russell 2000',
    'VIX - CBOE Volatility',
    'FTSE - FTSE 100',
  ],
  portfolio: [
    'Tech Portfolio',
    'Growth Portfolio',
    'Value Portfolio',
    'Income Portfolio',
    'Balanced Portfolio',
  ],
};

const SETTING_ICONS: Record<string, any> = {
  security: TrendingUp,
  benchmark: BarChart3,
  index: Building2,
};

export function GlobalSettingsDialog({
  open,
  onClose,
  requiredSettings,
  templateName,
  onConfirm,
}: GlobalSettingsDialogProps) {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [customInputs, setCustomInputs] = useState<Record<string, boolean>>({});

  const handleConfirm = () => {
    // Validate all required settings are filled
    const allFilled = requiredSettings.every(key => settings[key]?.trim());
    if (!allFilled) {
      return;
    }
    onConfirm(settings);
    setSettings({});
    setCustomInputs({});
    onClose();
  };

  const handleSelectChange = (key: string, value: string) => {
    if (value === '__custom__') {
      setCustomInputs({ ...customInputs, [key]: true });
      setSettings({ ...settings, [key]: '' });
    } else {
      setSettings({ ...settings, [key]: value });
      setCustomInputs({ ...customInputs, [key]: false });
    }
  };

  const getSettingLabel = (key: string): string => {
    const labels: Record<string, string> = {
      security: 'Security Symbol',
      benchmark: 'Benchmark Index',
      portfolio: 'Portfolio Name',
      index: 'Index Symbol',
    };
    return labels[key] || key.charAt(0).toUpperCase() + key.slice(1);
  };

  const getSettingPlaceholder = (key: string): string => {
    const placeholders: Record<string, string> = {
      security: 'e.g., AAPL, MSFT, TSLA',
      benchmark: 'e.g., SPY, QQQ, DIA',
      portfolio: 'e.g., Tech Portfolio',
      index: 'e.g., ^GSPC, ^DJI',
    };
    return placeholders[key] || `Enter ${key}`;
  };

  const allFilled = requiredSettings.every(key => settings[key]?.trim());

  const Icon = (key: string) => SETTING_ICONS[key] || TrendingUp;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-[#0A0A0A] border-[#1A1A1A]">
        <DialogHeader>
          <DialogTitle className="text-white">Configure Template Settings</DialogTitle>
          <DialogDescription className="text-gray-400">
            The "{templateName}" template requires the following settings to be configured.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {requiredSettings.map((key) => {
            const SettingIcon = Icon(key);
            const options = QUICK_OPTIONS[key] || [];
            const showCustomInput = customInputs[key];

            return (
              <div key={key} className="space-y-2">
                <Label htmlFor={key} className="text-sm text-gray-300 flex items-center gap-2">
                  <SettingIcon className="w-4 h-4 text-blue-500" />
                  {getSettingLabel(key)}
                </Label>
                
                {!showCustomInput ? (
                  <Select 
                    value={settings[key] || ''} 
                    onValueChange={(value) => handleSelectChange(key, value)}
                  >
                    <SelectTrigger className="bg-[#1A1A1A] border-[#2A2A2A] text-white">
                      <SelectValue placeholder={`Select ${getSettingLabel(key).toLowerCase()}...`} />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-[#2A2A2A] text-white max-h-64">
                      {options.map((option) => (
                        <SelectItem 
                          key={option} 
                          value={option}
                          className="focus:bg-blue-600/10 focus:text-blue-400 cursor-pointer"
                        >
                          {option}
                        </SelectItem>
                      ))}
                      <SelectItem 
                        value="__custom__"
                        className="focus:bg-blue-600/10 focus:text-blue-400 cursor-pointer border-t border-gray-800 text-blue-400"
                      >
                        + Enter Custom {getSettingLabel(key)}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="space-y-2">
                    <Input
                      id={key}
                      value={settings[key] || ''}
                      onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                      placeholder={getSettingPlaceholder(key)}
                      className="bg-[#1A1A1A] border-[#2A2A2A] text-white placeholder:text-gray-500"
                      autoFocus
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setCustomInputs({ ...customInputs, [key]: false });
                        setSettings({ ...settings, [key]: '' });
                      }}
                      className="text-xs text-gray-400 hover:text-white h-7"
                    >
                      ← Back to Quick Options
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            className="bg-transparent border-[#2A2A2A] text-gray-300 hover:bg-[#1A1A1A]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!allFilled}
            className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create Workspace
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}