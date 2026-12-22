/*
	Everything you read on the site comes from this file.

	- Leave a value as "" (or a list as []) and that part of the page disappears.
	- To add a picture, put it in src/lib/assets, import it below, and use it like the others.
*/
import crmAccounts from './assets/crm-accounts.webp';
import dailyReport from './assets/daily-report.webp';
import eventLanding from './assets/event-landing-page.webp';
import eventMobile from './assets/event-mobile-screens.webp';
import expenseTracker from './assets/expense-tracker.webp';
import grossProfit from './assets/gross-profit-dashboard.webp';
import upcycle from './assets/upcycle-register-device.webp';

export type Picture = { src: string; width: number; height: number; alt: string };

export type Project = {
	title: string;
	type: string;
	summary: string;
	result: string;
	images: Picture[];
	link: string;
	wide?: boolean;
	// Tile colours: any CSS background. dark: true switches the text to white.
	background: string;
	dark?: boolean;
};

// Each step is drawn by ProcessStage.svelte, which has one picture per visual.
export type Step = {
	visual: 'requirements' | 'flow' | 'wireframe' | 'design' | 'build' | 'test';
	step: string;
	detail: string;
};

export type Content = {
	pageTitle: string;
	pageDescription: string;
	name: string;
	role: string;
	intro: string;
	email: string;
	resume: string;
	headline: string;
	heroImage: Picture;
	heroSides: Picture[];
	projectsNote: string;
	projects: Project[];
	moreProjects: { title: string; summary: string; link: string }[];
	stats: { value: string; label: string }[];
	process: { heading: string; note: string; steps: Step[] };
	about: {
		photo?: Picture;
		paragraphs: string[];
		skills: { group: string; items: string }[];
	};
	experience: { when: string; title: string; place: string; points: string[] }[];
	contact: { heading: string; text: string; links: { label: string; url: string }[] };
};

export const content: Content = {
	pageTitle: "Ayushi Jain, UI/UX designer",
	pageDescription:
		"Portfolio of Ayushi Jain, a UI/UX designer in Noida, India, for B2B and enterprise software: CRM, billing, ticketing and analytics tools.",

	name: "Ayushi Jain",
	role: "UI/UX designer for B2B and enterprise software",
	headline: "Business software that is easy to work in.",
	intro: "I design CRM, billing, ticketing and analytics tools, from the first client requirement to screens that developers have built and people have tested.",

	email: "piyab127@gmail.com",
	resume: "", // to add a "Read the CV" button: import cv from './assets/cv.pdf' above, then write cv here

	// The screen on the laptop at the top, and the four behind it, from left to right.
	heroImage: { src: grossProfit, width: 1280, height: 615, alt: "Gross profit dashboard designed by Ayushi Jain" },
	heroSides: [
		{ src: dailyReport, width: 1280, height: 720, alt: "" },
		{ src: expenseTracker, width: 1280, height: 676, alt: "" },
		{ src: crmAccounts, width: 1280, height: 719, alt: "" },
		{ src: upcycle, width: 1280, height: 603, alt: "" },
	],

	// Large projects, with one or more screens each. wide: true makes a project fill the row.
	projectsNote: "Screens are from my Figma files.",
	projects: [
		{
			title: "CRM and billing system",
			background: "linear-gradient(170deg, #ffe9e6, #ffc9c4)",
			wide: true,
			type: "Mini-ERP",
			summary: "I took a mini-ERP from requirements to user flows, UI and prototypes. Creating an account starts with one choice, vendor or customer, and the list tags each account the same way.",
			result: "Device inventory screens cut asset discrepancies by 15%.",
			images: [
				{ src: crmAccounts, width: 1280, height: 719, alt: "CRM accounts list with a prompt to create a vendor or customer account" },
			],
			link: "https://www.figma.com/design/MQtySIPbdjC4OdWfWNmu6d/CRM",
		},
		{
			title: "Gross profit dashboard",
			background: "linear-gradient(170deg, #14233f, #04070f)",
			dark: true,
			type: "Analytics",
			summary: "One view of profit by client, vendor and project that makes underperforming accounts easy to spot. Totals stay at the top, and profit percentages run from green to red.",
			result: "",
			images: [
				{ src: grossProfit, width: 1280, height: 615, alt: "Gross profit dashboard with totals and a table of cost, sell and profit by country" },
			],
			link: "https://www.figma.com/design/4Zpzvv6V8GTqFBfsnIdjTU/GP",
		},
		{
			title: "Upcycle",
			background: "linear-gradient(170deg, #eef6dc, #c5dd9c)",
			type: "Device lifecycle",
			summary: "I created the UX flow and prototypes for tracking IT device health.",
			result: "",
			images: [
				{ src: upcycle, width: 1280, height: 603, alt: "Form to register a new device, over the device list" },
			],
			link: "https://www.figma.com/design/8xeCE7VmaPUUWBkpJ7vZFh/device-inventory",
		},
		{
			title: "Event management app and web",
			background: "linear-gradient(170deg, #fff7b0, #ffe03d)",
			wide: true,
			type: "Mobile and web",
			summary: "I gathered requirements, created journey maps and wireframes, and prototyped the mobile and web designs.",
			result: "",
			images: [
				{ src: eventLanding, width: 1280, height: 648, alt: "Landing page of the Udghosh event platform" },
				{ src: eventMobile, width: 1068, height: 428, alt: "Five mobile screens for adding users and managing events" },
			],
			link: "https://www.figma.com/design/6OsrIKtl9K2Hx2FhzNSQ4f/Event-management",
		},
		{
			title: "Expense tracker",
			background: "linear-gradient(170deg, #eaf0ff, #c3d3fb)",
			type: "Finance",
			summary: "A department-wise expense dashboard. Each category opens for detail, and shaded columns help the eye stay on the right month.",
			result: "",
			images: [
				{ src: expenseTracker, width: 1280, height: 676, alt: "Expense table by category and month" },
			],
			link: "https://www.figma.com/design/bCzHdhuRcBtQ87ypsKchj5/Expense-tracker",
		},
		{
			title: "Daily report app",
			background: "linear-gradient(170deg, #3348e8, #1b2799)",
			dark: true,
			type: "Internal tool",
			summary: "A quick flow for submitting daily task updates, with today's and tomorrow's tasks on one screen.",
			result: "",
			images: [
				{ src: dailyReport, width: 1280, height: 720, alt: "Daily report screen with today's and tomorrow's tasks" },
			],
			link: "https://www.figma.com/design/fjL8Ae2aU32uAKRrRVSiyN/Daily-Report-UI",
		},
	],

	// Smaller projects, shown as a list.
	moreProjects: [
		{ title: "Xbridge Live", summary: "Designed the flow for assigning engineers to tickets and tracking live status, built around a clear dispatch board.", link: "" },
		{ title: "Total City Mapper", summary: "Designed the flow from CSV upload to a map of serviceable areas, so teams can find engineers near a city.", link: "" },
		{ title: "Sell Cost App", summary: "Mapped role-based flows and designed screens that generate rate cards by location, vendor and project.", link: "" },
		{ title: "Flower shop", summary: "Designed and built product listing, cart and profile screens.", link: "https://www.figma.com/design/xroMK490YbXOjHZ7VOTMd9/Flower-shop" },
		{ title: "Spotify clone", summary: "Built playlist, artist and player screens with reusable components.", link: "" },
	],

	stats: [
		{ value: "20", label: "projects across web and mobile software" },
		{ value: "15%", label: "fewer asset discrepancies with the device inventory screens" },
		{ value: "8+", label: "years of total work experience" },
	],

	process: {
		heading: "One screen, from request to release.",
		note: "Sketches made for this page, based on the CRM accounts screen.",
		steps: [
			{ visual: "requirements", step: "Requirements", detail: "I sit with the client to understand the business goal and who will use the product. For the CRM, that meant accounts, projects, orders, invoices, tickets and attendance in one place." },
			{ visual: "flow", step: "User flow", detail: "I map each step a user takes, and get the flow agreed before drawing screens." },
			{ visual: "wireframe", step: "Wireframe", detail: "I set the layout and content of each screen without colour or styling." },
			{ visual: "design", step: "Design and prototype", detail: "I design the full UI in Figma and make it clickable, so stakeholders can sign off early." },
			{ visual: "build", step: "Build with developers", detail: "I hand off the design and stay with the team through development, helping with HTML and CSS." },
			{ visual: "test", step: "A/B test", detail: "Once it is developed, I compare versions of the flow and design, then refine." },
		],
	},

	about: {
		// To add a photo: import it at the top like the screens, then
		// photo: { src: portrait, width: 1200, height: 1500, alt: "Portrait of Ayushi Jain" },
		photo: undefined,
		paragraphs: [
			"I'm a UI/UX designer in Noida, India, with almost 8.5 years of total work experience and 20 projects across web and mobile software.",
			"Before design I ran an LED production line and gave clients technical support. That second job built the communication and problem-solving skills I now use in design work.",
		],
		skills: [
			{ group: "UX", items: "Requirement gathering, user research, user flows, journey maps, information architecture, wireframing, usability testing, A/B testing" },
			{ group: "UI", items: "High-fidelity design, prototyping, design systems, responsive design, dashboards" },
			{ group: "Tools", items: "Figma, Adobe XD, Canva, HTML5, CSS3" },
			{ group: "Languages", items: "English (professional), Hindi (native)" },
		],
	},

	// Newest first.
	experience: [
		{
			when: "Aug 2024 to present", title: "UI/UX Frontend Designer", place: "Total IT Consult",
			points: [
				"Design a CRM system end to end, from client requirements to high-fidelity Figma screens for workflows, gross profit dashboards and vendor tracking.",
				"Create user flows, wireframes and interactive prototypes for stakeholder sign-off before development, which reduced revision cycles.",
				"Work with developers through handoff and build, delivering responsive HTML and CSS.",
				"Run A/B tests on developed screens to compare flows and design options, then refine.",
			],
		},
		{
			when: "Nov 2023 to Aug 2024", title: "UI/UX Design Consultant", place: "POD IT Services",
			points: [
				"Turned client requirements into user flows, wireframes and Figma prototypes.",
				"Handled several client projects at once, using a shared design system for consistency.",
			],
		},
		{
			when: "Sep 2021 to Oct 2023", title: "UI/UX Developer", place: "JM Housing",
			points: [
				"Owned UX design and frontend build, from Figma wireframes to responsive HTML and CSS.",
				"Set up reusable components and colour and typography tokens for a consistent UI.",
			],
		},
		{
			when: "Aug 2018 to Sep 2020", title: "Technical Advisor", place: "iEnergizer",
			points: ["Provided technical support and advice to clients."],
		},
		{
			when: "Jun 2017 to Aug 2018", title: "Production Manager", place: "KKV Delta LED Product Pvt. Ltd.",
			points: ["Managed end-to-end production of LED bulbs, panels, drivers and fixtures, including schedules and the assembly line."],
		},
		{ when: "2017", title: "B.Tech", place: "UIET, Kurukshetra University", points: [] },
	],

	contact: {
		heading: "Looking for a UI/UX designer? Let's talk.",
		text: "Write to me about web and mobile software.",
		links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/ayushi-jain-90b594b9" }],
	},
};
