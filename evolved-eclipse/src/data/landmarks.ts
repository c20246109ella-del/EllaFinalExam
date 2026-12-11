export interface Landmark {
	id: string;
	name: string;
	location: string;
	category: 'HERITAGE' | 'HISTORICAL' | 'NATURE';
	description: string;
	image: string;
	imageAlt: string;
	landmarkPageImage: string;
	landmarkPageImageAlt: string;
	landmarkPagePhotoCredit: string;
	landmarkPagePhotoCreditUrl: string;
	href: string;
	photoCredit: string;
	photoCreditUrl: string;
}

export const landmarks: Landmark[] = [
	{
		id: 'baclayon-church',
		name: 'Baclayon Church',
		location: 'Baclayon, Bohol',
		category: 'HERITAGE',
		description:
			'Founded in 1596, this coral-stone church is one of Bohol’s enduring Spanish-era heritage landmarks.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/f/f1/Baclayon_Church_Bohol_1.jpg',
		imageAlt: 'The altar inside Baclayon Church in Bohol, Philippines',
		landmarkPageImage:
			'https://upload.wikimedia.org/wikipedia/commons/6/6e/Baclayon_Church_2017_2_exterior_pillar_Bohol.jpg',
		landmarkPageImageAlt: 'A coral-stone exterior detail of Baclayon Church in Bohol',
		landmarkPagePhotoCredit: 'Øyvind Holmstad · CC BY-SA 4.0',
		landmarkPagePhotoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Baclayon_Church_2017_2_exterior_pillar_Bohol.jpg',
		href: '/landmarks#baclayon-church',
		photoCredit: 'Philip Nalangan · CC BY 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Baclayon_Church_Bohol_1.jpg',
	},
	{
		id: 'blood-compact-shrine',
		name: 'Blood Compact Shrine',
		location: 'Bool District, Tagbilaran City',
		category: 'HISTORICAL',
		description:
			'A seaside monument remembering the 1565 Sandugo between Datu Sikatuna and Miguel López de Legazpi.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/c/ce/Blood_Compact_Shrine.jpg',
		imageAlt: 'The Blood Compact Shrine in Tagbilaran, Bohol',
		landmarkPageImage:
			'https://upload.wikimedia.org/wikipedia/commons/a/a4/Bloodcompactmarker.jpg',
		landmarkPageImageAlt: 'The historical marker at the Blood Compact Shrine in Tagbilaran',
		landmarkPagePhotoCredit: 'pinay05 · Public domain',
		landmarkPagePhotoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Bloodcompactmarker.jpg',
		href: '/landmarks#blood-compact-shrine',
		photoCredit: 'AroundBohol · CC BY 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Blood_Compact_Shrine.jpg',
	},
	{
		id: 'chocolate-hills',
		name: 'Chocolate Hills',
		location: 'Carmen, Bohol',
		category: 'NATURE',
		description:
			'Distinctive rounded limestone hills form an extraordinary landscape that changes color with the seasons.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/3/34/Chocolate_Hills_Bohol_1.jpg',
		imageAlt: 'A green panorama of the Chocolate Hills in Bohol',
		landmarkPageImage:
			'https://upload.wikimedia.org/wikipedia/commons/d/d1/Chocolate_Hills_Bohol_2.jpg',
		landmarkPageImageAlt: 'A broad view of the Chocolate Hills in Bohol',
		landmarkPagePhotoCredit: 'Lady01v · CC BY-SA 4.0',
		landmarkPagePhotoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Chocolate_Hills_Bohol_2.jpg',
		href: '/landmarks#chocolate-hills',
		photoCredit: 'Lady01v · CC BY-SA 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Chocolate_Hills_Bohol_1.jpg',
	},
	{
		id: 'loboc-church',
		name: 'Loboc Church',
		location: 'Loboc, Bohol',
		category: 'HERITAGE',
		description:
			'A historic parish church beside the Loboc River and an enduring landmark of the town’s religious heritage.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/0/0b/Loboc_Church_Bohol_01.jpg',
		imageAlt: 'The historic Loboc Church in Bohol',
		landmarkPageImage:
			'https://upload.wikimedia.org/wikipedia/commons/0/0b/Loboc_Church_Bohol_01.jpg',
		landmarkPageImageAlt: 'The historic Loboc Church in Bohol',
		landmarkPagePhotoCredit: 'Philip Nalangan · CC BY 4.0',
		landmarkPagePhotoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Loboc_Church_Bohol_01.jpg',
		href: '/landmarks#loboc-church',
		photoCredit: 'Philip Nalangan · CC BY 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Loboc_Church_Bohol_01.jpg',
	},
	{
		id: 'philippine-tarsier-sanctuary',
		name: 'Philippine Tarsier Sanctuary',
		location: 'Corella, Bohol',
		category: 'NATURE',
		description:
			'A conservation destination for learning about Bohol’s Philippine tarsier and its forest habitat.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/b/b0/Philippine_tarsier_%28Carlito_syrichta_fraterculus%29_Bohol.jpg',
		imageAlt: 'A Philippine tarsier resting among branches in Bohol',
		landmarkPageImage:
			'https://upload.wikimedia.org/wikipedia/commons/4/40/Philippine_tarsier_%28Carlito_syrichta_fraterculus%29_Bohol_2.jpg',
		landmarkPageImageAlt: 'A Philippine tarsier in its Bohol forest habitat',
		landmarkPagePhotoCredit: 'Charles J. Sharp · CC BY-SA 4.0',
		landmarkPagePhotoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Philippine_tarsier_(Carlito_syrichta_fraterculus)_Bohol_2.jpg',
		href: '/landmarks#philippine-tarsier-sanctuary',
		photoCredit: 'Charles J. Sharp · CC BY-SA 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Philippine_tarsier_(Carlito_syrichta_fraterculus)_Bohol.jpg',
	},
	{
		id: 'dauis-church',
		name: 'Dauis Church',
		location: 'Dauis, Panglao Island',
		category: 'HERITAGE',
		description:
			'A Spanish-era coral-stone church and a landmark of faith and local heritage on Panglao Island.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/f/f4/Dauis_Church_in_Dauis_Bohol.jpg',
		imageAlt: 'The historic Dauis Church in Bohol',
		landmarkPageImage:
			'https://upload.wikimedia.org/wikipedia/commons/f/f4/Dauis_Church_in_Dauis_Bohol.jpg',
		landmarkPageImageAlt: 'The historic Dauis Church on Panglao Island in Bohol',
		landmarkPagePhotoCredit: 'Herbertkikoy · CC BY-SA 4.0',
		landmarkPagePhotoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Dauis_Church_in_Dauis_Bohol.jpg',
		href: '/landmarks#dauis-church',
		photoCredit: 'Herbertkikoy · CC BY-SA 4.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Dauis_Church_in_Dauis_Bohol.jpg',
	},
	{
		id: 'hinagdanan-cave',
		name: 'Hinagdanan Cave',
		location: 'Dauis, Panglao Island',
		category: 'NATURE',
		description:
			'A limestone cavern known for its natural openings, striking formations, and underground pool.',
		image:
			'https://upload.wikimedia.org/wikipedia/commons/8/86/Hinagdanan_cave%2C_Bohol.jpg',
		imageAlt: 'The limestone interior of Hinagdanan Cave in Bohol',
		landmarkPageImage:
			'https://upload.wikimedia.org/wikipedia/commons/8/86/Hinagdanan_cave%2C_Bohol.jpg',
		landmarkPageImageAlt: 'The limestone interior of Hinagdanan Cave in Bohol',
		landmarkPagePhotoCredit: 'Qaalvin · CC BY-SA 3.0',
		landmarkPagePhotoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Hinagdanan_cave,_Bohol.jpg',
		href: '/landmarks#hinagdanan-cave',
		photoCredit: 'Qaalvin · CC BY-SA 3.0',
		photoCreditUrl:
			'https://commons.wikimedia.org/wiki/File:Hinagdanan_cave,_Bohol.jpg',
	},
];
