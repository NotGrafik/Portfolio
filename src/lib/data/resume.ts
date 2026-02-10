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
	name: 'Pablo Jean Louis',
	initials: 'PJL',
	url: 'https://yourwebsite.com',
	location: 'Toulouse',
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
				url: 'https://github.com/NotGrafik',
				icon: 'https://cdn.simpleicons.org/github/000000',
				dark_icon: 'https://cdn.simpleicons.org/github/ffffff',
				navbar: true
			},
			LinkedIn: {
				name: 'LinkedIn',
				url: 'https://linkedin.com/in/yourusername',
				icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/LinkedIn_icon.svg/3840px-LinkedIn_icon.svg.png',
				navbar: true
			},
			email: {
				name: 'Send Email',
				url: 'mailto:pablo.jeanlouis.pro@gmail.com',
				icon: 'https://cdn.simpleicons.org/gmail',
				navbar: true
			}
		}
	}
};
