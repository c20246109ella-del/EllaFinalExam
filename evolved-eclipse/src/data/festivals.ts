export interface Festival {
	id: string;
	name: string;
	location: string;
	category: string;
	description: string;
	image: string;
	imageAlt: string;
	href: string;
	infoUrl: string;
	photoCredit: string;
	photoCreditUrl: string;
}

export const festivals: Festival[] = [
	{
		id: 'sandugo',
		name: 'Sandugo Festival',
		location: 'Tagbilaran City, Bohol',
		category: 'Historical · Cultural',
		description:
			'A cultural celebration commemorating the 1565 blood compact between Datu Sikatuna and Miguel López de Legazpi.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/b/b0/Sandugo_sa_Bohol_Festival_2.jpg',
		imageAlt: 'A cultural performance during the Sandugo Festival in Bohol',
		href: '/festivals#sandugo',
		infoUrl: 'https://tourism.bohol.gov.ph/sandugo-sa-bohol-2026/',
		photoCredit: 'Mhlayson · CC BY-SA 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Sandugo_sa_Bohol_Festival_2.jpg',
	},
	{
		id: 'bolibong-kingking',
		name: 'Bolibong Kingking Festival',
		location: 'Loboc, Bohol',
		category: 'Faith · Music & tradition',
		description:
			'A Loboc celebration rooted in faith and local music traditions, with a name recalling the sounds of drums and gongs.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/e/eb/Loboc_Church_Bohol_02.jpg',
		imageAlt: 'The historic Loboc Church in the town that celebrates Bolibong Kingking',
		href: '/festivals#bolibong-kingking',
		infoUrl: 'https://tourism.bohol.gov.ph/2020/09/16/festival-and-events-2020/',
		photoCredit: 'Philip Nalangan · CC BY 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Loboc_Church_Bohol_02.jpg',
	},
	{
		id: 'ubi-festival',
		name: 'Ubi Festival',
		location: 'Tagbilaran City, Bohol',
		category: 'Agriculture · Food traditions',
		description:
			'An annual celebration of Bohol’s ubi varieties, local farming, and the food traditions surrounding the purple yam.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/3/3c/Dioscorea_alata_-_Purple_yam_tuber_-_Mindanao%2C_Philippines.jpg',
		imageAlt:
			'Purple yam tubers, the crop celebrated at Bohol’s Ubi Festival; photographed in Mindanao',
		href: '/festivals#ubi-festival',
		infoUrl: 'https://tourism.bohol.gov.ph/2023/01/20/22nd-ubi-festival/',
		photoCredit: 'Obsidian Soul · CC BY-SA 3.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Dioscorea_alata_-_Purple_yam_tuber_-_Mindanao,_Philippines.jpg',
	},
	{
		id: 'sikatuna-festival',
		name: 'Sikatuna Festival',
		location: 'Sikatuna, Bohol',
		category: 'Local heritage',
		description:
			'A community celebration associated with the cultural identity and local heritage of Sikatuna.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/6/62/Sikatuna_Bohol_2.jpg',
		imageAlt: 'A view of Sikatuna, Bohol',
		href: '/festivals#sikatuna-festival',
		infoUrl: 'https://tourism.bohol.gov.ph/visitbohol-sikatuna/',
		photoCredit: 'P199 · CC BY-SA 3.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Sikatuna_Bohol_2.jpg',
	},
];
