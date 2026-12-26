// ============================================================================
// feed — the posts. Front only for now: this is the shape an admin/back end
// would fill in later, so nothing else in the page has to change when it does.
//
//   title  short heading, ZCOOL 60
//   date   already formatted for display; the back end can send it as-is
//   body   plain text; whether a post is "long" is decided by how many lines
//          this comes out to once rendered (over 3 -> the long layout), not by
//          anything stored here
//   image  the circle on the right. null leaves the empty slot the board shows
//   links  up to two; anything past the second is ignored
// ============================================================================

const FEED = [
  {
    "id": "post-5",
    "title": "untorra is out on steam!",
    "date": "15 december 2026",
    "body": "my myst inspired game is available on Steam! give it a try!",
    "image": "./previews/post-5.png",
    "links": [
      {
        "label": "steam",
        "href": "https://store.steampowered.com/app/5515410/Untorra/"
      }
    ]
  },
  {
    "id": "post-7",
    "title": "banner pact demo is out",
    "date": "09 october 2026",
    "body": "banner pact demo, which i made 6 track orchestral ost for is out on steam now! check it out!",
    "image": "./previews/post-7.png",
    "links": [
      {
        "label": "give it a listen!",
        "href": "#all-music/soundtracks/banner-pact"
      },
      {
        "label": "play on steam",
        "href": "https://store.steampowered.com/app/5441340/Banner_Pact/"
      }
    ]
  },
  {
    "id": "post-6",
    "title": "untorra is available on CDs!",
    "date": "13 september 2026",
    "body": "untorra is a tranquilly eerie soundtrack for a nineties-inspired point-and-click puzzle game. developed, composed and written by Matt Swan and for the first time ever available on CDs via EmpyreanRecords. the game itself is currently available only on physical media but will get released online in a couple of months",
    "image": "./previews/post-6.jpg",
    "links": [
      {
        "label": "buy CD",
        "href": "https://empyrean-records.myshopify.com/products/emp08-matt-swan-untorra?variant=58441317876056&fbclid=PAVERFWAUP-01wZG9mAmZkaWQWUOJ1nD-ZMF8bUdVJL1m4505smNTyAGV4dG4DYWVtAjEwAHNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp5m0VqzVoXrEwh6ff7j49Ht8EsjI4x8pQBNlyHNNkAdX3AuaTs4gkC5QjZdr_aem_-3HFpAclP3xkbL9aanGAGw"
      }
    ]
  },
  {
    "id": "post-1",
    "title": "best sound award!",
    "date": "21 august 2026",
    "body": "\"a completely fictional story about a city inside a whale\" won best sound at the Lilac Spark Award!",
    "image": "./previews/post-1.jpg",
    "links": [
      {
        "label": "this thing won it <-",
        "href": "#all-music/soundtracks/fictional-story"
      }
    ]
  },
  {
    "id": "post-4",
    "title": "indie tracker",
    "date": "05 august 2026",
    "body": "i've finally got my indie tracker to a usable enough state to upload it here! what it does: the site parses indie trailers from YouTube and gets all the devs' contacts it can. useful if you're looking for work in game dev. feel free to use it!",
    "image": "./previews/post-4.jpg",
    "links": [
      {
        "label": "indie tracker",
        "href": "https://indietracker.site"
      }
    ]
  },
  {
    "id": "post-3",
    "title": "tickstack",
    "date": "26 july 2026",
    "body": "TICKSTACK is a game where you have to climb as high as possible by stacking blocks into platforms. every block costs time.\n\nmade by ln404 for GMTK game jam 2026 with my track playing during gameplay.",
    "image": "./previews/post-3.jpg",
    "links": [
      {
        "label": "play on itch",
        "href": "https://ln404.itch.io/tickstack"
      }
    ]
  },
  {
    "id": "post-2",
    "title": "very serious fish spin simulator",
    "date": "19 july 2026",
    "body": "\"very serious fish spin simulator\" by ln404 with my track \"a school of fish\" is out on itch.io!\nmy rating: 100/100",
    "image": "./previews/post-2.jpg",
    "links": [
      {
        "label": "play on itch",
        "href": "https://ln404.itch.io/fish-spin-simulator"
      }
    ]
  }
];
