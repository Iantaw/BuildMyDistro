import './App.css';
import GradientText from './GradientText.tsx';
import { useState } from 'react';
import { commandsTable, getCommand } from './commandsTable';

function App() {
  const debianEnvironmentOptions = ['Plasma', 'Xfce', 'LXDE', 'GNOME', 'LXQt', 'MATE'];
  const [selectedDebianEnvironment, setSelectedDebianEnvironment] = useState<string>(debianEnvironmentOptions[3]);
  const osOptions = ['Debian', 'Arch', 'Ubuntu'];
  const [selectedOS, setSelectedOS] = useState<string>(osOptions[1]);
  const [isGenerated, setIsGenerated] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string>('');

  const [selectedSecurity, setSelectedSecurity] = useState<string[]>([]);
  const [selectedBrowsers, setSelectedBrowsers] = useState<string[]>([]);
  const [selectedSocial, setSelectedSocial] = useState<string[]>([]);
  const [selectedHyprland, setSelectedHyprland] = useState<string[]>([]);
  const [selectedMultimedia, setSelectedMultimedia] = useState<string[]>([]);
  const [selectedProductivity, setSelectedProductivity] = useState<string[]>([]);
  const [selectedDevtools, setSelectedDevtools] = useState<string[]>([]);
  const [selectedGaming, setSelectedGaming] = useState<string[]>([]);

  const toggleSelection = (
    item: string,
    selected: string[],
    setSelected: (val: string[]) => void
  ) => {
    setSelected(
      selected.includes(item)
        ? selected.filter(i => i !== item)
        : [...selected, item]
    );
  };

  const createButtonGroup = (
    items: string[],
    selected: string[],
    setSelected: (val: string[]) => void,
    className: string
  ) => (
    <div className={className}>
      {items.map(item => (
        <button
          key={item}
          type="button"
          className={`btn btn-outline-primary ${selected.includes(item) ? 'active' : ''}`}
          data-bs-toggle="button"
          onClick={() => toggleSelection(item, selected, setSelected)}
        >
          {item}
        </button>
      ))}
    </div>
  );

  const createSingleSelectButtonGroup = (
    items: string[],
    selected: string,
    setSelected: (val: string) => void,
    className: string
  ) => (
    <div className={className}>
      {items.map(item => (
        <button
          key={item}
          type="button"
          className={`btn btn-outline-primary ${selected === item ? 'active' : ''}`}
          onClick={() => setSelected(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );

  function generateScript() {
    const generateCommands = (selectedApps: string[], category: keyof typeof commandsTable): string[] => {
      return selectedApps
        .map(app => getCommand(category, app, selectedOS || ''))
        .filter(command => command !== '');
    };

    const browserCommands = generateCommands(selectedBrowsers, 'browsers');
    const socialCommands = generateCommands(selectedSocial, 'social');
    const securityCommands = generateCommands(selectedSecurity, 'security');
    const multimediaCommands = generateCommands(selectedMultimedia, 'multimedia');
    const productivityCommands = generateCommands(selectedProductivity, 'productivity');
    const devtoolsCommands = generateCommands(selectedDevtools, 'devtools');
    const gamingCommands = generateCommands(selectedGaming, 'gaming');
    const hyprlandCommands = selectedOS === 'Arch' ? generateCommands(selectedHyprland, 'hyprland') : [];
    const desktopEnvCommands = selectedOS === 'Debian' ? generateCommands([selectedDebianEnvironment], 'desktopEnvironment') : [];

    let scriptSections = [];

    if (browserCommands.length > 0) {
      scriptSections.push(`echo "🌐 Installing browsers..."\n${browserCommands.join('\n')}\necho "✅ Browsers installed!"`);
    }
    if (socialCommands.length > 0) {
      scriptSections.push(`echo "💬 Installing social applications..."\n${socialCommands.join('\n')}\necho "✅ Social applications installed!"`);
    }
    if (securityCommands.length > 0) {
      scriptSections.push(`echo "🔒 Installing security tools..."\n${securityCommands.join('\n')}\necho "✅ Security tools installed!"`);
    }
    if (multimediaCommands.length > 0) {
      scriptSections.push(`echo "🎵 Installing multimedia applications..."\n${multimediaCommands.join('\n')}\necho "✅ Multimedia applications installed!"`);
    }
    if (productivityCommands.length > 0) {
      scriptSections.push(`echo "📝 Installing productivity tools..."\n${productivityCommands.join('\n')}\necho "✅ Productivity tools installed!"`);
    }
    if (devtoolsCommands.length > 0) {
      scriptSections.push(`echo "💻 Installing development tools..."\n${devtoolsCommands.join('\n')}\necho "✅ Development tools installed!"`);
    }
    if (gamingCommands.length > 0) {
      scriptSections.push(`echo "🎮 Installing gaming tools..."\n${gamingCommands.join('\n')}\necho "✅ Gaming tools installed!"`);
    }
    if (hyprlandCommands.length > 0) {
      scriptSections.push(`echo "✨ Installing Hyprland customization tools..."\n${hyprlandCommands.join('\n')}\necho "✅ Hyprland customization tools installed!"`);
    }
    if (desktopEnvCommands.length > 0) {
      scriptSections.push(`echo "🖥️ Installing desktop environment..."\n${desktopEnvCommands.join('\n')}\necho "✅ Desktop environment installed!"`);
    }

    const script = `#!/bin/bash
echo "🚀 Starting custom ${selectedOS} setup..."
echo "📦 This script will install the selected applications"
echo ""

${scriptSections.join('\n\n')}

echo ""
echo "🎉 All done! Your custom ${selectedOS} setup is complete!"
echo "🔄 Please reboot your system if needed."`;

    setGeneratedScript(script);
    setIsGenerated(true);
  }

  function handleDownload() {
    const blob = new Blob([generatedScript], { type: 'application/x-sh' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'my-custom-distro.sh';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <GradientText
        colors={['#40ffaa', '#4079ff', '#40ffaa', '#4079ff', '#40ffaa']}
        animationSpeed={3}
        showBorder={false}
        className="custom-class"
      >
        BuildMyDistro
      </GradientText>

      <p className="title-description">A simple way to customize your own Distro!</p>

      <p className="os-description">Operating System</p>
      <div className="os-selector d-flex justify-content-center gap-2">
        {osOptions.map(os => (
          <button
            key={os}
            type="button"
            className={`btn btn-outline-primary ${selectedOS === os ? 'active' : ''}`}
            onClick={() => setSelectedOS(os)}
          >
            {os}
          </button>
        ))}
      </div>

      <p className="security-description">Security</p>
      {createButtonGroup(['ufw', 'ClamAV', 'KeepassXC', 'Tor Browser', 'WireGuard'], selectedSecurity, setSelectedSecurity, 'security-selector')}

      <p className="browser-description">Browser</p>
      {createButtonGroup(['Firefox', 'Brave', 'Chromium'], selectedBrowsers, setSelectedBrowsers, 'browsers-selector')}

      <p className="social-description">Social</p>
      {createButtonGroup(['Discord', 'Telegram', 'Element'], selectedSocial, setSelectedSocial, 'social-selector')}

      {selectedOS === 'Arch' && (
        <>
          <p className="hyprland-description">Hyprland Customization</p>
          {createButtonGroup(['Hyprland', 'Waybar, Wofi, Rofi', 'Pywal', 'Kitty', 'LXAppearance'], selectedHyprland, setSelectedHyprland, 'hyprland-customization-selector')}
        </>
      )}

      {selectedOS === 'Debian' && (
        <>
          <p className="desktop-environment-description">Desktop Environment</p>
          {createSingleSelectButtonGroup(debianEnvironmentOptions, selectedDebianEnvironment, setSelectedDebianEnvironment, 'desktop-environment-selector')}
        </>
      )}

      <p className="multimedia-description">Multimedia</p>
      {createButtonGroup(['VLC', 'MPV', 'Pavucontrol', 'Spotify'], selectedMultimedia, setSelectedMultimedia, 'multimedia-selector')}

      <p className="productivity-description">Productivity</p>
      {createButtonGroup(['LibreOffice', 'Evince', 'OnlyOffice', 'Zettlr'], selectedProductivity, setSelectedProductivity, 'productivity-selector')}

      <p className="devtools-description">Devtools</p>
      {createButtonGroup(['VS Code', 'Neovim', 'Git', 'Kitty', 'Flatpak'], selectedDevtools, setSelectedDevtools, 'devtools-selector')}

      <p className="gaming-description">Gaming</p>
      {createButtonGroup(['Steam', 'Lutris', 'MangoHUD', 'GameMode'], selectedGaming, setSelectedGaming, 'gaming-selector')}

      <p className="disclaimer">How this works: This will generate a .sh file for your system!</p>

      <div className="submit-button">
        {isGenerated ? (
          <div style={{ textAlign: 'center', width: '100%' }}>
            <pre style={{background: '#f4f4f4', padding: '15px', borderRadius: '5px', overflowX: 'auto', textAlign: 'left'}}>{generatedScript}</pre>
            <button className="download-button" onClick={handleDownload}>Download my distro!</button>
            <p className="instructions">Run this .sh file in your selected distro to add these tools!</p>
          </div>
        ) : (
          <button className="btn btn-success" onClick={generateScript}>
            Generate .sh File
          </button>
        )}
      </div>
    </>
  );
}

export default App;