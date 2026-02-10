import { HomeIcon, NotebookIcon, BriefcaseIcon, MailIcon } from 'lucide-svelte';
import type { ComponentType } from 'svelte';

interface NavbarItem {
	href: string;
	icon: ComponentType;
	label: string;
}

interface SocialLink {
	name: string;
	url: string;
	icon: string;
	dark_icon?: string;
	navbar: boolean;
}

interface ContactInfo {
	email: string;
	tel: string;
	social: Record<string, SocialLink>;
}

interface ResumeData {
	name: string;
	initials: string;
	url: string;
	location: string;
	description: string;
	summary: string;
	avatarUrl: string;
	navbar: NavbarItem[];
	contact: ContactInfo;
}

export const DATA: ResumeData = {
	name: 'Your Name',
	initials: 'YN',
	url: 'https://yourwebsite.com',
	location: 'Your Location',
	description: 'Your description here',
	summary: 'Your summary here',
	avatarUrl: '/avatar.jpg',
	navbar: [
		{ href: '/', icon: HomeIcon, label: 'Home' },
		{ href: '#about', icon: NotebookIcon, label: 'About' },
		{ href: '#work', icon: BriefcaseIcon, label: 'Work' },
		{ href: '#contact', icon: MailIcon, label: 'Contact' }
	],
	contact: {
		email: 'hello@example.com',
		tel: '+123456789',
		social: {
			GitHub: {
				name: 'GitHub',
				url: 'https://github.com/yourusername',
				icon: 'https://cdn.simpleicons.org/github/000000',
				dark_icon: 'https://cdn.simpleicons.org/github/ffffff',
				navbar: true
			},
			LinkedIn: {
				name: 'LinkedIn',
				url: 'https://linkedin.com/in/yourusername',
				icon: 'https://cdn.simpleicons.org/linkedin',
				navbar: true
			},
			X: {
				name: 'X',
				url: 'https://x.com/yourusername',
				icon: 'https://cdn.simpleicons.org/x/000000',
				dark_icon: 'https://cdn.simpleicons.org/x/ffffff',
				navbar: true
			},
			email: {
				name: 'Send Email',
				url: 'mailto:hello@example.com',
				icon: 'https://cdn.simpleicons.org/gmail',
				navbar: true
			}
		}
	}
};
