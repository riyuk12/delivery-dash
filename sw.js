// Keeps a whole copy of the game on the phone, so it starts without a network. vite.config.ts makes sw.js out of this
// file and fills in the version and the list of files of the build.
//
// - The page itself is asked of the network first, so a new update shows on the next start. Without a network (or
//   when it takes too long) the copy is used.
// - Everything else comes from the copy. The code and css have their contents in their names, so a page always gets
//   the files that belong to it, never a mix of two updates.
// - A new update is first fetched completely, and only then takes over: when no page of the old one is open any more.
// - The play diary (/plays), older updates (/v/<number>/) and replays (?replay=) are left alone: always the network.

const VERSION = "d75c0198b222";
const FILES = ["assets/bangers-latin-400-normal-BJhzaRUP.woff2","assets/index-Bbv8zXDd.js","assets/index-BlVYq5ZV.css","./","manifest.webmanifest"];
/** The folder the game is in, for example "/" or "/games/rouge-drift/". */
const FOLDER = new URL("./", self.location.href).pathname;
const PREFIX = `rouge-drift ${FOLDER} `;
const CACHE = PREFIX + VERSION;
/** How long a start waits for the network before it takes the copy, in milliseconds. */
const PATIENCE = 3000;

self.addEventListener("install", (event) => {
  // files without the contents in their name (the page, the icons) are fetched fresh, not from the browser's cache
  const requests = FILES.map(
    (file) => new Request(file, { cache: file.startsWith("assets/") ? "default" : "reload" }),
  );
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)));
});

self.addEventListener("activate", (event) => {
  const clearOld = caches
    .keys()
    .then((names) =>
      Promise.all(
        names.filter((name) => name.startsWith(PREFIX) && name !== CACHE).map((name) => caches.delete(name)),
      ),
    );
  event.waitUntil(clearOld.then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(FOLDER))
    return;
  const path = url.pathname.slice(FOLDER.length);
  if (/^plays(\/|$)/.test(path) || /^v\/\d+\//.test(path) || url.searchParams.has("replay")) return;
  if (path === "sw.js") return;
  event.respondWith(request.mode === "navigate" ? openPage(request) : fromCopy(request));
});

/** The newest page from the network, or the copy if there is no network or it is too slow. */
async function openPage(request) {
  const copy = caches.open(CACHE).then((cache) => cache.match("./"));
  const network = fetch(request);
  const slow = new Promise((resolve) => setTimeout(resolve, PATIENCE));
  const first = await Promise.race([network.catch(() => null), slow]);
  if (first && (first.ok || first.type === "opaqueredirect")) return first;
  return (await copy) ?? network;
}

/** A file from this update's copy, else from an older copy, else from the network. */
async function fromCopy(request) {
  const cache = await caches.open(CACHE);
  return (await cache.match(request)) ?? (await caches.match(request)) ?? fetch(request);
}
