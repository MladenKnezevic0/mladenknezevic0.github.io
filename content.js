/* ------------------------------------------------------------------
   EDIT THIS FILE TO UPDATE YOUR SITE. You don't need to touch anything else.

   To add new work:
   1. Put your video or image in the "media" folder (videos under 25 MB).
   2. Copy one of the projects below and change the details.
      "cover" is the picture shown in the overview at the top (leave it out to use the video poster).
      "style" is the small label on the project (Cartoony, Realistic...). Leave it out to hide it.
   3. Upload the site again.
------------------------------------------------------------------- */
window.PORTFOLIO = {
  // Your name or brand. Leave empty to show "Roblox UI Design" instead.
  name: "Mladen",

  role: "Roblox UI Designer",
  status: "Open for commissions",

  // Each item is one line of the big headline.
  headline: ["Game UI", "players want", "to click."],

  intro: "I design and animate Roblox interfaces, from shops to crafting benches, so your game feels finished from the very first click. Everything here was made for real client games.",

  // Your Discord username. The contact section stays hidden until this is filled in.
  discord: "mlden",

  // Optional extra links, for example: { label: "Roblox", url: "https://www.roblox.com/users/..." }
  links: [],

  projects: [
    {
      title: "Fossil Dig Interface",
      style: "Cartoony",
      label: "Client project",
      description: "A full desert-themed interface set in one hand-drawn fossil style: a bone shop, crafting with locked tiers, class select with perks, party creation and a quest board.",
      tags: ["Shop", "Crafting", "Class select", "Quests", "Party"],
      video: "media/work-03.mp4",
      poster: "media/work-03-poster.jpg",
      // The two colours the page shifts to while this project is on screen.
      colors: ["#b8742c", "#128f88"],
      // Photos, shown as thumbnails that open full size.
      photos: [
        { src: "media/still-desert-buy-bones.jpg", alt: "Buy Bones shop with four bone packs and a Gift Bones button" },
        { src: "media/still-desert-crafting.jpg", alt: "Crafting menu with item grid, resource counters and craft button" },
        { src: "media/still-desert-classes.jpg", alt: "Class select with a grid of classes and a starter tools and perks panel" },
        { src: "media/still-desert-party.jpg", alt: "Create Party window with party size buttons" },
        { src: "media/still-desert-quests.jpg", alt: "Quest board with a quest header, star ratings and a grid of quests" },
      ],
    },
    {
      title: "Sci-Fi Shooter Menus",
      style: "Semi-realistic",
      label: "UI project",
      description: "A sharp blue menu system for a team-based FPS: home screen, server browser, armory, team and loadout setup and a spawn point map.",
      tags: ["FPS", "Armory", "Loadout", "Server browser", "Deploy map"],
      video: "media/work-10.mp4",
      poster: "media/work-10-poster.jpg",
      ratio: 2.249,
      colors: ["#1d4ed8", "#0b2a5b"],
      photos: [
        { src: "media/still-fps-home.jpg", alt: "Home screen with the current map, play button and loadout summary" },
        { src: "media/still-fps-servers.jpg", alt: "Server browser with mode, region, player count and ping" },
        { src: "media/still-fps-armory.jpg", alt: "Armory with primary weapons and a stat panel" },
        { src: "media/still-fps-loadout.jpg", alt: "Loadout screen with armour pack, rank, class, weapons and perks" },
        { src: "media/still-fps-deploy.jpg", alt: "Deploy screen with a map of three spawn points" },
      ],
    },
    {
      title: "Anime Tower Defense UI",
      cover: "media/cover-atd.jpg",
      style: "Cartoony",
      label: "UI project",
      description: "A full revamp of the interface for an anime tower defense game: store with bundles and currency, inventory, unit collection, quests, areas, codes, daily rewards, settings and a battle pass, each in its own colour theme, plus in-match wave and unit panels.",
      tags: ["Store", "Units", "Quests", "Battle pass", "Daily rewards", "Wave HUD"],
      video: "media/work-13.mp4",
      poster: "media/work-13-poster.jpg",
      ratio: 2.25,
      colors: ["#7a2bd1", "#e0a21a"],
      photos: [
        { src: "media/still-atd-hud.jpg", alt: "In-match screen with wave counter, menu buttons and the equipped unit bar" },
        { src: "media/still-atd-store.jpg", alt: "Store featured tab with the Astral Vanguard bundle and gem and coin packs" },
        { src: "media/still-atd-inventory.jpg", alt: "Inventory with relics and items and a Star Shard detail panel" },
        { src: "media/still-atd-units.jpg", alt: "Units menu with a unit grid and an Astral Oracle stat panel" },
        { src: "media/still-atd-quests.jpg", alt: "Quests menu with quest points progress and claimable quests" },
        { src: "media/still-atd-areas.jpg", alt: "Areas menu with lobby areas and a teleport button" },
        { src: "media/still-atd-codes.jpg", alt: "Codes window with a redeemed code message" },
        { src: "media/still-atd-daily.jpg", alt: "Daily rewards with a four day streak and a Day 7 prize" },
        { src: "media/still-atd-settings.jpg", alt: "Settings menu with volume sliders and toggles" },
        { src: "media/still-atd-battlepass.jpg", alt: "Battle pass with free and premium reward tiers" },
      ],
    },
    {
      title: "Off Track Racing UI",
      cover: "media/cover-offtrack.jpg",
      style: "Cartoony",
      label: "Client project",
      description: "The interface for Off Track, a party racing game: lobby, season pass, party codes, garage and career stats, plus the race loop with results, track piece picking, car tuning and map voting.",
      tags: ["Lobby", "Season pass", "Garage", "Race results", "Map vote"],
      videos: [
        { label: "Lobby", video: "media/work-14.mp4", poster: "media/work-14-poster.jpg", ratio: 2.252 },
        { label: "Race", video: "media/work-15.mp4", poster: "media/work-15-poster.jpg", ratio: 2.25 },
      ],
      colors: ["#6d3fd1", "#12a5b8"],
      photos: [
        { src: "media/still-offtrack-lobby.jpg", alt: "Lobby with the Play button and party, garage and career menus" },
        { src: "media/still-offtrack-season-pass.jpg", alt: "Season pass with premium and free reward tracks" },
        { src: "media/still-offtrack-party.jpg", alt: "Party window with a lobby code and a join box" },
        { src: "media/still-offtrack-garage.jpg", alt: "Garage window for picking car paint" },
        { src: "media/still-offtrack-career.jpg", alt: "Career overview with race stats and leaderboards button" },
        { src: "media/still-offtrack-controls.jpg", alt: "Controls tab with input method, steering and camera settings" },
        { src: "media/still-offtrack-results.jpg", alt: "Race results with finishing times for four racers" },
        { src: "media/still-offtrack-pick.jpg", alt: "Pick one screen where racers choose a track piece" },
        { src: "media/still-offtrack-garage-race.jpg", alt: "Four player car tuning screen before a race" },
        { src: "media/still-offtrack-map-vote.jpg", alt: "Map vote with a circuit preview" },
      ],
    },
    {
      title: "Sports Game Menus",
      label: "UI project",
      description: "A dark red menu system for a competitive sports game, in two versions. V2 adds a live season home screen, player banners, a character creator, badges and a full store on top of V1's builds, matchmaking and daily tasks.",
      tags: ["Main menu", "Build creator", "Season pass", "Store", "Dark theme"],
      // Two videos: the newest version first. Swap the two lines to show V1 first.
      videos: [
        { label: "V2", video: "media/work-08.mp4", poster: "media/work-08-poster.jpg", ratio: 2.382 },
        { label: "V1", video: "media/work-07.mp4", poster: "media/work-07-poster.jpg" },
      ],
      colors: ["#b3122e", "#6a1226"],
      photos: [
        { src: "media/still-sports2-main-menu.jpg", alt: "V2 home screen with a Season 1 is live banner, quick actions, player card and daily challenges" },
        { src: "media/still-sports2-season-pass.jpg", alt: "V2 season pass at tier 4 of 30 with free and premium reward rows" },
        { src: "media/still-sports2-banners.jpg", alt: "V2 player banners grid with owned, equipped and locked banners" },
        { src: "media/still-sports2-create-player.jpg", alt: "V2 create your player screen with skin tones, hairstyles and hair colours" },
        { src: "media/still-sports2-build-creator.jpg", alt: "V2 build creator with build name, archetype presets and preset stats" },
        { src: "media/still-sports2-badges.jpg", alt: "V2 badges and anomalies step with the Heat Check badge tiers" },
        { src: "media/still-sports2-coin-store.jpg", alt: "V2 store coins tab with five coin packs from 5,000 to 150,000 coins" },
        { src: "media/still-sports-matchmaking.jpg", alt: "V1 matchmaking screen with game mode tabs and a choice of preset characters" },
        { src: "media/still-sports-daily-tasks.jpg", alt: "V1 daily tasks screen with a coin reward and a list of tasks with progress bars" },
      ],
    },
    {
      title: "MOBA HUD and Item Shop",
      cover: "media/cover-moba.jpg",
      style: "Realistic",
      label: "UI project",
      description: "An in-match interface for a MOBA: score bar, ability and item bar with tooltips, player stats and a full item shop with filters and build paths.",
      tags: ["HUD", "Item shop", "Tooltips", "MOBA"],
      video: "media/work-11.mp4",
      poster: "media/work-11-poster.jpg",
      ratio: 2.249,
      colors: ["#8a6a1f", "#3b2a63"],
      photos: [
        { src: "media/still-moba-hud.jpg", alt: "In-match HUD with score bar, ability bar, items and an ability tooltip" },
        { src: "media/still-moba-shop.jpg", alt: "Item shop with item tiers, item details and build path" },
        { src: "media/still-moba-filter.jpg", alt: "Item shop filtered to attack damage items" },
      ],
    },
    {
      title: "Stud Style Game UI",
      cover: "media/cover-stud.jpg",
      style: "Cartoony",
      label: "UI project",
      description: "A bright, chunky stud-style interface for a collect-and-steal game: a crate and pass shop, egg index, inventory, base upgrades, daily rewards, a spin wheel, trading and a leaderboard.",
      tags: ["Stud style", "Shop", "Trading", "Spin wheel", "Daily rewards"],
      video: "media/work-09.mp4",
      poster: "media/work-09-poster.jpg",
      ratio: 2.252,
      colors: ["#2fb344", "#e8378f"],
      photos: [
        { src: "media/still-stud-shop.jpg", alt: "Full screen with side buttons and the shop open on a limited mystery crate" },
        { src: "media/still-stud-index.jpg", alt: "Index window on the Volcano zone with legendary, mythic and secret eggs" },
        { src: "media/still-stud-inventory.jpg", alt: "Inventory window with equipped eggs and an Angel Wings item panel" },
        { src: "media/still-stud-base-upgrades.jpg", alt: "Base upgrades window with slot, floor and security upgrades" },
        { src: "media/still-stud-daily-rewards.jpg", alt: "Daily rewards window with a four day streak and a Mega Chest on day 7" },
        { src: "media/still-stud-spin-wheel.jpg", alt: "Spin wheel window with a prize list and odds" },
        { src: "media/still-stud-trading.jpg", alt: "Trading window with both players' offers and a ready button" },
      ],
    },
    {
      title: "Volleyball Game UI",
      cover: "media/cover-volley.jpg",
      label: "UI project",
      description: "A glossy neon interface for a volleyball game: ability spin with pity and odds, shop with bundles and passes, inventory, settings and an in-match scoreboard with action buttons.",
      tags: ["Ability spin", "Shop", "Inventory", "Scoreboard", "Mobile buttons"],
      video: "media/work-12.mp4",
      poster: "media/work-12-poster.jpg",
      ratio: 2.245,
      colors: ["#1fb6e8", "#8a2be2"],
      photos: [
        { src: "media/still-volley-abilities.jpg", alt: "Ability spin screen with the current ability, odds table and spin buttons" },
        { src: "media/still-volley-shop.jpg", alt: "Shop with a passes tab and VIP, 2x emotes and skip offers" },
        { src: "media/still-volley-inventory.jpg", alt: "Inventory with category tabs and an item preview" },
        { src: "media/still-volley-settings.jpg", alt: "Settings window with toggles" },
        { src: "media/still-volley-hud.jpg", alt: "Match HUD with a scoreboard, timer and bump, set and dive buttons" },
      ],
    },
    {
      title: "Emote Wheel",
      cover: "media/cover-emote.jpg",
      label: "UI project",
      description: "A radial emote menu in a dark, glassy blue style: eight quick-play slots, five pages to flip through and clear hover and selected states.",
      tags: ["Radial menu", "Emotes", "Hover states", "Paging"],
      video: "media/work-04.mp4",
      poster: "media/work-04-poster.jpg",
      colors: ["#1f4fd8", "#0f8fb8"],
      photos: [
        { src: "media/still-emote-wheel.jpg", alt: "Emote wheel on page 1 of 5 with Wave, Groove, Dance and Cheer emotes" },
        { src: "media/still-emote-slot.jpg", alt: "Emote wheel with an empty slot highlighted under the cursor" },
        { src: "media/still-emote-page-two.jpg", alt: "Emote wheel after flipping to page 2" },
      ],
    },
    {
      title: "Seasonal Shops",
      cover: "media/cover-seasonal.jpg",
      style: "Cartoony",
      label: "Client project",
      description: "A shop that changes with the season, with an animated switch from a Halloween storefront to a snow-covered Christmas one.",
      tags: ["Shop", "Seasonal themes", "Animated transitions"],
      video: "media/work-01.mp4",
      poster: "media/work-01-poster.jpg",
      colors: ["#5b2bc4", "#f0741a"],
      photos: [
        { src: "media/still-halloween-shop.jpg", alt: "Halloween shop frame with pumpkins and a ghost" },
        { src: "media/still-christmas-featured.jpg", alt: "Christmas shop featured offers with a Mega Gift card" },
        { src: "media/still-christmas-items.jpg", alt: "Christmas shop item cards with candy cane currency packs" },
      ],
    },
  ],
};
