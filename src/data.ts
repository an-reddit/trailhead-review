export type CommentData = {
  id: string
  author: string
  initials: string
  tone: 'moss' | 'clay' | 'sky' | 'sand'
  time: string
  body: string
  score: number
  isOriginalPoster?: boolean
  replies: CommentData[]
}

export const post = {
  community: 'r/CoastTrails',
  author: 'ferryframes',
  time: '8 hr. ago',
  tag: 'Photo',
  title: 'Caught the first ferry to Bowen. It looked like another planet.',
  body: 'Left Horseshoe Bay just before sunrise. The fog cleared for maybe thirty seconds, just long enough to take this.',
  image: `${import.meta.env.BASE_URL}bowen-ferry.webp`,
  imageAlt: 'A white passenger ferry crosses misty blue water between dark forested mountains at dawn.',
  score: 128,
}

export const seedComments: CommentData[] = [
  {
    id: 'c1', author: 'northshorefern', initials: 'NF', tone: 'moss',
    time: '7 hr. ago', score: 32,
    body: 'The fog sitting right on the water is unreal. Was this taken from the upper deck?',
    replies: [
      {
        id: 'c2', author: 'ferryframes', initials: 'FF', tone: 'clay', isOriginalPoster: true,
        time: '6 hr. ago', score: 14,
        body: 'Yep, right at the back on the upper deck. I almost stayed inside because it was so cold.',
        replies: [
          {
            id: 'c3', author: 'tideline', initials: 'TL', tone: 'sky',
            time: '5 hr. ago', score: 8,
            body: 'That corner is my favourite too. It faces back toward the mountains on the way out.',
            replies: [
              {
                id: 'c4', author: 'mapandmug', initials: 'MM', tone: 'sand',
                time: '4 hr. ago', score: 4,
                body: 'Saving this for the next clear Saturday. Thanks for the tip!',
                replies: [],
              },
            ],
          },
        ],
      },
      {
        id: 'c5', author: 'overcastal', initials: 'OA', tone: 'sky',
        time: '4 hr. ago', score: 5,
        body: 'You also get a nice angle from the little pier if you arrive early.',
        replies: [],
      },
    ],
  },
  {
    id: 'c6', author: 'cedarsteps', initials: 'CS', tone: 'sand',
    time: '6 hr. ago', score: 19,
    body: 'The walk around Killarney Lake is lovely after the first sailing. We had the whole trail to ourselves last time.',
    replies: [
      {
        id: 'c7', author: 'westwardlee', initials: 'WL', tone: 'moss',
        time: '3 hr. ago', score: 6,
        body: 'Seconding Killarney Lake. The loop is easy to follow from Snug Cove.',
        replies: [],
      },
    ],
  },
  {
    id: 'c8', author: 'raincheck99', initials: 'RC', tone: 'clay',
    time: '2 hr. ago', score: 3,
    body: 'This makes me want to take my camera on the ferry again.',
    replies: [],
  },
]

export const relatedPosts = [
  {
    slug: 'snug-cove',
    title: 'A morning loop from Snug Cove to Killarney Lake',
    category: 'Trail report',
    stats: '86 points · 12 comments',
    summary: 'We left from the ferry terminal, followed the path through Crippen Park, and were back in the cove before lunch.',
  },
  {
    slug: 'shoreline',
    title: 'Favourite shoreline walks without a car?',
    category: 'Question',
    stats: '54 points · 26 comments',
    summary: 'Looking for a weekend walk reachable by transit or ferry. A quiet place to sit by the water would be a bonus.',
  },
  {
    slug: 'dawn-photos',
    title: 'What do you bring for cold-weather photography?',
    category: 'Discussion',
    stats: '41 points · 9 comments',
    summary: 'My camera handled the cold better than my hands. I’d love to hear what you pack for a dawn shoot.',
  },
]
