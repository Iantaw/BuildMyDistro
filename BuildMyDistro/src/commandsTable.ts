type OSCommand = {
  arch: string;
  ubuntu: string;
  debian: string;
};

type CategoryCommands = {
  [key: string]: OSCommand;
};

type CommandsTable = {
  browsers: CategoryCommands;
  social: CategoryCommands;
  security: CategoryCommands;
  multimedia: CategoryCommands;
  productivity: CategoryCommands;
  devtools: CategoryCommands;
  gaming: CategoryCommands;
  hyprland: CategoryCommands;
  desktopEnvironment: CategoryCommands;
};

export const commandsTable = {
  browsers: {
    Firefox: {
      arch: 'sudo pacman -S --noconfirm firefox',
      ubuntu: 'sudo apt install -y firefox',
      debian: 'sudo apt install -y firefox-esr'
    },
    Brave: {
      arch: 'yay -S --noconfirm brave-bin',
      ubuntu: 'sudo apt install -y curl && sudo curl -fsSLo /usr/share/keyrings/brave-browser-archive-keyring.gpg https://brave.com/static-assets/images/brave-browser-archive-keyring.gpg && echo "deb [signed-by=/usr/share/keyrings/brave-browser-archive-keyring.gpg arch=amd64] https://brave-browser-apt-release.s3.brave.com/ stable main" | sudo tee /etc/apt/sources.list.d/brave-browser-release.list && sudo apt update && sudo apt install -y brave-browser',
      debian: 'sudo apt install -y curl && sudo curl -fsSLo /usr/share/keyrings/brave-browser-archive-keyring.gpg https://brave.com/static-assets/images/brave-browser-archive-keyring.gpg && echo "deb [signed-by=/usr/share/keyrings/brave-browser-archive-keyring.gpg arch=amd64] https://brave-browser-apt-release.s3.brave.com/ stable main" | sudo tee /etc/apt/sources.list.d/brave-browser-release.list && sudo apt update && sudo apt install -y brave-browser'
    },
    Chromium: {
      arch: 'sudo pacman -S --noconfirm chromium',
      ubuntu: 'sudo apt install -y chromium-browser',
      debian: 'sudo apt install -y chromium'
    }
  },
  social: {
    Discord: {
      arch: 'sudo pacman -S --noconfirm discord',
      ubuntu: 'wget -O discord.deb "https://discord.com/api/download?platform=linux&format=deb" && sudo apt install -y ./discord.deb',
      debian: 'wget -O discord.deb "https://discord.com/api/download?platform=linux&format=deb" && sudo apt install -y ./discord.deb'
    },
    Telegram: {
      arch: 'sudo pacman -S --noconfirm telegram-desktop',
      ubuntu: 'sudo apt install -y telegram-desktop',
      debian: 'sudo apt install -y telegram-desktop'
    },
    Element: {
      arch: 'sudo pacman -S --noconfirm element-desktop',
      ubuntu: 'sudo apt install -y element-desktop',
      debian: 'sudo apt install -y element-desktop'
    }
  },
  security: {
    ufw: {
      arch: 'sudo pacman -S --noconfirm ufw',
      ubuntu: 'sudo apt install -y ufw',
      debian: 'sudo apt install -y ufw'
    },
    ClamAV: {
      arch: 'sudo pacman -S --noconfirm clamav',
      ubuntu: 'sudo apt install -y clamav',
      debian: 'sudo apt install -y clamav'
    },
    KeepassXC: {
      arch: 'sudo pacman -S --noconfirm keepassxc',
      ubuntu: 'sudo apt install -y keepassxc',
      debian: 'sudo apt install -y keepassxc'
    },
    'Tor Browser': {
      arch: 'yay -S --noconfirm tor-browser',
      ubuntu: 'sudo add-apt-repository -y ppa:micahflee/ppa && sudo apt update && sudo apt install -y torbrowser-launcher',
      debian: 'sudo apt install -y torbrowser-launcher'
    },
    WireGuard: {
      arch: 'sudo pacman -S --noconfirm wireguard-tools',
      ubuntu: 'sudo apt install -y wireguard',
      debian: 'sudo apt install -y wireguard'
    }
  },
  multimedia: {
    VLC: {
      arch: 'sudo pacman -S --noconfirm vlc',
      ubuntu: 'sudo apt install -y vlc',
      debian: 'sudo apt install -y vlc'
    },
    MPV: {
      arch: 'sudo pacman -S --noconfirm mpv',
      ubuntu: 'sudo apt install -y mpv',
      debian: 'sudo apt install -y mpv'
    },
    Pavucontrol: {
      arch: 'sudo pacman -S --noconfirm pavucontrol',
      ubuntu: 'sudo apt install -y pavucontrol',
      debian: 'sudo apt install -y pavucontrol'
    },
    Spotify: {
      arch: 'yay -S --noconfirm spotify',
      ubuntu: 'curl -sS https://download.spotify.com/debian/pubkey_0D811D58.gpg | sudo gpg --dearmor -o /usr/share/keyrings/spotify-archive-keyring.gpg && echo "deb [signed-by=/usr/share/keyrings/spotify-archive-keyring.gpg] http://repository.spotify.com stable non-free" | sudo tee /etc/apt/sources.list.d/spotify.list && sudo apt update && sudo apt install -y spotify-client',
      debian: 'curl -sS https://download.spotify.com/debian/pubkey_0D811D58.gpg | sudo gpg --dearmor -o /usr/share/keyrings/spotify-archive-keyring.gpg && echo "deb [signed-by=/usr/share/keyrings/spotify-archive-keyring.gpg] http://repository.spotify.com stable non-free" | sudo tee /etc/apt/sources.list.d/spotify.list && sudo apt update && sudo apt install -y spotify-client'
    }
  },
  productivity: {
    LibreOffice: {
      arch: 'sudo pacman -S --noconfirm libreoffice-fresh',
      ubuntu: 'sudo apt install -y libreoffice',
      debian: 'sudo apt install -y libreoffice'
    },
    Evince: {
      arch: 'sudo pacman -S --noconfirm evince',
      ubuntu: 'sudo apt install -y evince',
      debian: 'sudo apt install -y evince'
    },
    OnlyOffice: {
      arch: 'yay -S --noconfirm onlyoffice-bin',
      ubuntu: 'wget https://download.onlyoffice.com/install/desktop/editors/linux/onlyoffice-desktopeditors_amd64.deb && sudo apt install -y ./onlyoffice-desktopeditors_amd64.deb',
      debian: 'wget https://download.onlyoffice.com/install/desktop/editors/linux/onlyoffice-desktopeditors_amd64.deb && sudo apt install -y ./onlyoffice-desktopeditors_amd64.deb'
    },
    Zettlr: {
      arch: 'yay -S --noconfirm zettlr-bin',
      ubuntu: 'wget https://github.com/Zettlr/Zettlr/releases/latest/download/Zettlr.deb && sudo apt install -y ./Zettlr.deb',
      debian: 'wget https://github.com/Zettlr/Zettlr/releases/latest/download/Zettlr.deb && sudo apt install -y ./Zettlr.deb'
    }
  },
  devtools: {
    'VS Code': {
      arch: 'yay -S --noconfirm visual-studio-code-bin',
      ubuntu: 'wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg && sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/ && sudo sh -c \'echo "deb [arch=amd64] https://packages.microsoft.com/repos/vscode stable main" > /etc/apt/sources.list.d/vscode.list\' && sudo apt update && sudo apt install -y code',
      debian: 'wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg && sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/ && sudo sh -c \'echo "deb [arch=amd64] https://packages.microsoft.com/repos/vscode stable main" > /etc/apt/sources.list.d/vscode.list\' && sudo apt update && sudo apt install -y code'
    },
    Neovim: {
      arch: 'sudo pacman -S --noconfirm neovim',
      ubuntu: 'sudo apt install -y neovim',
      debian: 'sudo apt install -y neovim'
    },
    Git: {
      arch: 'sudo pacman -S --noconfirm git',
      ubuntu: 'sudo apt install -y git',
      debian: 'sudo apt install -y git'
    },
    Kitty: {
      arch: 'sudo pacman -S --noconfirm kitty',
      ubuntu: 'sudo apt install -y kitty',
      debian: 'sudo apt install -y kitty'
    },
    Flatpak: {
      arch: 'sudo pacman -S --noconfirm flatpak',
      ubuntu: 'sudo apt install -y flatpak',
      debian: 'sudo apt install -y flatpak'
    }
  },
  gaming: {
    Steam: {
      arch: 'sudo pacman -S --noconfirm steam',
      ubuntu: 'sudo apt install -y steam',
      debian: 'sudo apt install -y steam'
    },
    Lutris: {
      arch: 'sudo pacman -S --noconfirm lutris',
      ubuntu: 'sudo add-apt-repository -y ppa:lutris-team/lutris && sudo apt update && sudo apt install -y lutris',
      debian: 'sudo add-apt-repository -y ppa:lutris-team/lutris && sudo apt update && sudo apt install -y lutris'
    },
    MangoHUD: {
      arch: 'sudo pacman -S --noconfirm mangohud',
      ubuntu: 'sudo apt install -y mangohud',
      debian: 'sudo apt install -y mangohud'
    },
    GameMode: {
      arch: 'sudo pacman -S --noconfirm gamemode',
      ubuntu: 'sudo apt install -y gamemode',
      debian: 'sudo apt install -y gamemode'
    }
  },
  hyprland: {
    Hyprland: {
      arch: 'sudo pacman -S --noconfirm hyprland',
      ubuntu: '',
      debian: ''
    },
    'Waybar, Wofi, Rofi': {
      arch: 'sudo pacman -S --noconfirm waybar wofi rofi',
      ubuntu: '',
      debian: ''
    },
    Pywal: {
      arch: 'sudo pacman -S --noconfirm python-pywal',
      ubuntu: '',
      debian: ''
    },
    LXAppearance: {
      arch: 'sudo pacman -S --noconfirm lxappearance',
      ubuntu: '',
      debian: ''
    }
  },
  desktopEnvironment: {
    'KDE Plasma': {
      arch: '',
      ubuntu: '',
      debian: 'sudo apt install kde-standard'
    },
    GNOME: {
      arch: '',
      ubuntu: '',
      debian: 'sudo apt install gnome-session'
    },
    Xfce: {
      arch: '',
      ubuntu: '',
      debian: 'sudo apt install xubuntu-desktop'
    },
    LXDE: {
      arch: '',
      ubuntu: '',
      debian: 'sudo apt install lxde'
    },
    LXQt: {
      arch: '',
      ubuntu: '',
      debian: 'sudo apt install lubuntu-desktop'
    },
    MATE: {
      arch: '',
      ubuntu: '',
      debian: 'sudo apt install mate-desktop-environment mate-desktop-environment-extras ubuntu-mate-themes'
    }
  }
};

export function getCommand(category: keyof CommandsTable, appName: string, os: string): string {
  const osKey = os.toLowerCase() as 'arch' | 'ubuntu' | 'debian';
  const app = commandsTable[category][appName];
  return app?.[osKey] || '';
}