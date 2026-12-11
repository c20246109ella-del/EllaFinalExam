export interface Landmark {
	name: string;
	location: string;
	description: string;
	image: string;
	imageAlt: string;
	href: string;
	photoCredit: string;
	photoCreditUrl: string;
}

export const landmarks: Landmark[] = [
	{
		name: 'Baclayon Church',
		location: 'Baclayon, Bohol',
		description:
			'Founded in 1596, this coral-stone church is one of Bohol’s enduring Spanish-era heritage landmarks.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/f/f1/Baclayon_Church_Bohol_1.jpg',
		imageAlt: 'The altar inside Baclayon Church in Bohol, Philippines',
		href: '/landmarks',
		photoCredit: 'Philip Nalangan · CC BY 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Baclayon_Church_Bohol_1.jpg',
	},
	{
		name: 'Blood Compact Shrine',
		location: 'Bool District, Tagbilaran City',
		description:
			'A seaside monument remembering the 1565 Sandugo between Datu Sikatuna and Miguel López de Legazpi.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/c/ce/Blood_Compact_Shrine.jpg',
		imageAlt: 'The Blood Compact Shrine in Tagbilaran, Bohol',
		href: '/landmarks',
		photoCredit: 'AroundBohol · CC BY 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Blood_Compact_Shrine.jpg',
	},
	{
		name: 'Chocolate Hills',
		location: 'Carmen, Bohol',
		description:
			'Distinctive rounded limestone hills form an extraordinary landscape that changes color with the seasons.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/3/34/Chocolate_Hills_Bohol_1.jpg',
		imageAlt: 'A green panorama of the Chocolate Hills in Bohol',
		href: '/landmarks',
		photoCredit: 'Lady01v · CC BY-SA 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Chocolate_Hills_Bohol_1.jpg',
	},
];
