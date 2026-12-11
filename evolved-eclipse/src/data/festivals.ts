export interface Festival {
	name: string;
	location: string;
	category: string;
	description: string;
	image: string;
	imageAlt: string;
	href: string;
	photoCredit: string;
	photoCreditUrl: string;
}

export const festivals: Festival[] = [
	{
		name: 'Sandugo Festival',
		location: 'Tagbilaran City',
		category: 'History · City celebration',
		description:
			'An annual celebration that remembers Bohol’s historic Sandugo through performances, pageantry, and community gatherings.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/b/b0/Sandugo_sa_Bohol_Festival_2.jpg',
		imageAlt: 'A cultural performance during the Sandugo Festival in Bohol',
		href: '/festivals',
		photoCredit: 'Mhlayson · CC BY-SA 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Sandugo_sa_Bohol_Festival_2.jpg',
	},
	{
		name: 'Bolibong Kingking Festival',
		location: 'Loboc, Bohol',
		category: 'Loboc · Faith & tradition',
		description:
			'A community celebration in Loboc where music, dance, and local tradition come together.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/f/f7/Loboc_River_Cruise_%28Poblacion%2C_Loboc%2C_Bohol%3B_01-12-2023%29.jpg',
		imageAlt: 'A river cruise on the Loboc River in the town of Loboc, Bohol',
		href: '/festivals',
		photoCredit: 'Patrickroque01 · CC BY-SA 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Loboc_River_Cruise_(Poblacion,_Loboc,_Bohol;_01-12-2023).jpg',
	},
];
