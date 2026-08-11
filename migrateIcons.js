const fs = require('fs');
const path = require('path');

const directoryToSearch = path.join(__dirname, 'app');
const componentsDirectory = path.join(__dirname, 'components');

const iconMappings = {
    // react-icons/fi
    'FiUser': 'User',
    'FiMail': 'Mail',
    'FiPhone': 'Phone',
    'FiLock': 'Lock',
    'FiMapPin': 'MapPin',
    'FiSend': 'Send',
    'FiBriefcase': 'Briefcase',
    'FiClock': 'Clock',
    'FiDollarSign': 'DollarSign',
    'FiSearch': 'Search',
    'FiChevronRight': 'ChevronRight',
    'FiChevronLeft': 'ChevronLeft',
    'FiCheckCircle': 'CheckCircle',
    'FiX': 'X',
    'FiPlay': 'Play',
    'FiImage': 'Image',
    'FiCalendar': 'Calendar',
    'FiCode': 'Code',
    'FiArrowRight': 'ArrowRight',
    'FiArrowLeft': 'ArrowLeft',
    'FiPlus': 'Plus',
    'FiStar': 'Star',
    'FiCheck': 'Check',
    'FiShield': 'Shield',
    'FiCreditCard': 'CreditCard',
    'FiTrendingUp': 'TrendingUp',
    'FiAward': 'Award',
    'FiTarget': 'Target',
    'FiUsers': 'Users',
    'FiTool': 'PenTool',
    'FiAlertCircle': 'AlertCircle',
    'FiKey': 'Key',
    'FiVideo': 'Video',
    'FiPlusCircle': 'PlusCircle',
    'FiSave': 'Save',
    'FiTrash2': 'Trash2',
    'FiFileText': 'FileText',
    'FiPlayCircle': 'PlayCircle',
    'FiMoreVertical': 'MoreVertical',
    'FiMonitor': 'Monitor',
    'FiDownload': 'Download',
    'FiShare2': 'Share2',
    'FiLoader': 'Loader',
    'FiActivity': 'Activity',
    'FiXCircle': 'XCircle',
    'FiAlertTriangle': 'AlertTriangle',
    'FiShoppingCart': 'ShoppingCart',
    'FiBook': 'Book',
    'FiPackage': 'Package',
    'FiEdit3': 'Edit3',
    'FiUploadCloud': 'UploadCloud',
    'FiFile': 'File',
    'FiRefreshCw': 'RefreshCw',
    'FiEye': 'Eye',
    'FiMenu': 'Menu',
    'FiBookOpen': 'BookOpen',
    'FiCpu': 'Cpu',
    'FiGrid': 'Grid',
    'FiHome': 'Home',
    'FiPieChart': 'PieChart',
    'FiClipboard': 'Clipboard',
    'FiMessageSquare': 'MessageSquare',
    'FiLogOut': 'LogOut',
    'FiSettings': 'Settings',
    'FiInfo': 'Info',
    'FiHeart': 'Heart',
    'FiFacebook': 'Facebook',
    'FiYoutube': 'Youtube',
    'FiInstagram': 'Instagram',
    'FiLinkedin': 'Linkedin',
    'FiGithub': 'Github',
    'FiTwitter': 'Twitter',
    'FiLogOut': 'LogOut',

    // react-icons/fa
    'FaStar': 'Star',
    'FaShoppingCart': 'ShoppingCart',
    'FaCheck': 'Check',
    'FaGraduationCap': 'GraduationCap',
    'FaArrowRight': 'ArrowRight',
    'FaArrowLeft': 'ArrowLeft',
    'FaRocket': 'Rocket',
    'FaQuoteLeft': 'Quote',
    'FaChalkboardTeacher': 'Presentation',
    'FaLaptopCode': 'Laptop',
    'FaCertificate': 'Award'
};

function processDirectory(directory) {
    const files = fs.readdirSync(directory);

    for (const file of files) {
        const fullPath = path.join(directory, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            processFile(fullPath);
        }
    }
}

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let hasChanges = false;

    // Find react-icons imports
    const importRegex = /import\s+{([^}]+)}\s+from\s+['"]react-icons\/(fi|fa|io5|md|ri|bi)['"];?/g;
    let match;

    while ((match = importRegex.exec(content)) !== null) {
        const importStr = match[0];
        const iconListStr = match[1];
        const items = iconListStr.split(',').map(i => i.trim()).filter(Boolean);

        let newIcons = [];
        let replacements = [];

        for (const item of items) {
            let cleanItem = item;
            let aliasMatch = item.match(/(.+)\s+as\s+(.+)/);
            let alias = null;

            if (aliasMatch) {
                cleanItem = aliasMatch[1].trim();
                alias = aliasMatch[2].trim();
            }

            const lucideIcon = iconMappings[cleanItem] || cleanItem.replace(/^(Fi|Fa|Io|Md|Ri|Bi)/, '');
            newIcons.push(lucideIcon);
            replacements.push({
                old: alias || cleanItem,
                new: lucideIcon
            });
        }

        // Remove old import
        content = content.replace(importStr, `import { ${[...new Set(newIcons)].join(', ')} } from 'lucide-react';`);

        // Replace components in JSX
        for (const rep of replacements) {
            // Self-closing tags: <FiUser ... /> -> <User ... />
            const selfClosingRegex = new RegExp(`<${rep.old}(\\s|>)`, 'g');
            content = content.replace(selfClosingRegex, `<${rep.new}$1`);

            // Opening tags: <FiUser> -> <User>
            const openTagRegex = new RegExp(`<${rep.old}>`, 'g');
            content = content.replace(openTagRegex, `<${rep.new}>`);

            // Closing tags: </FiUser> -> </User>
            const closeTagRegex = new RegExp(`</${rep.old}>`, 'g');
            content = content.replace(closeTagRegex, `</${rep.new}>`);

            // Component references: icon = {<FiUser />} -> icon = {<User />}
            // Wait, self-closing regex handles <FiUser />
        }

        hasChanges = true;
    }

    if (hasChanges) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated icons in ${filePath}`);
    }
}

processDirectory(directoryToSearch);
processDirectory(componentsDirectory);
console.log('Migration complete.');
