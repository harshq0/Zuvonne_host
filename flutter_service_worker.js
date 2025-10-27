'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "0d5dbbcc2c92e09f1f1dc08a92fa8d4a",
"assets/AssetManifest.bin.json": "8dbe800de6280129a3319a7356485cbc",
"assets/AssetManifest.json": "1ef2d8659af094cd88e395e4d88a0a78",
"assets/assets/png/ai-image.png": "b4d6ccdc82e6afaf1eabc5825e2cb3a4",
"assets/assets/png/call.png": "d072d6d1a41246c0bdb9ca0b25c65be7",
"assets/assets/png/certified.png": "ef0eb74233bed22403bd01f674e41c44",
"assets/assets/png/cloud.png": "154284049d0e8dfc21c1c46fd6ee3a07",
"assets/assets/png/competitive.png": "87d72b13d34ef150483a2ebdff39b4ac",
"assets/assets/png/deliver.png": "f1c63970fee76ac021a0d9f8b0e17124",
"assets/assets/png/digital.png": "7755191d8a9f1f079adc0df471c01dde",
"assets/assets/png/email.png": "fc665716704c089e9cf1a1908b8f68d5",
"assets/assets/png/execute.png": "f4909328d84033f76e2ee317ff307691",
"assets/assets/png/hand.png": "73821a7e266150db1f682fa19ea58805",
"assets/assets/png/healthcare.png": "aa2e270ffedf5bb6d9b210c4df636f70",
"assets/assets/png/idea.png": "084a91c5a05245a4b79d8f72310a0f84",
"assets/assets/png/internet.png": "317e049fb3e2269a391fdcdad9a08a16",
"assets/assets/png/logo.png": "3b2d30dd06cc4e3c7cd576c66367d1d6",
"assets/assets/png/mail.png": "ed5050622a6153de8f0e15e036559573",
"assets/assets/png/money.png": "184cf0540c3714e068b4b788766ad9c2",
"assets/assets/png/office.png": "cb9494f3f84b54728e0cafbd47fbcc53",
"assets/assets/png/person-logo.png": "14b3f99d8556aed2ed3e8ba9455337d3",
"assets/assets/png/person.png": "84027b440e596af13a905a9c05810b93",
"assets/assets/png/phone.png": "7d4aff7a53351e771f1e93807945ebe8",
"assets/assets/png/project.png": "030f7619aea20062f773d235ef4506c7",
"assets/assets/png/provide.png": "1e2bca107ce809c73a2152188609a178",
"assets/assets/png/retail.png": "a3ee475c627386a82cc0d286f581773c",
"assets/assets/png/scale.png": "d3f669c58364322413481780f3c77ce1",
"assets/assets/png/settings.png": "c9b707e8b61f5fe820bf22d5910eb34d",
"assets/assets/png/thumb.png": "7150d4f0e3747187e15899702dd1449d",
"assets/assets/png/user.png": "88f16bfdc42818e1aa0950baa387dba1",
"assets/assets/svg/arrow-down.svg": "764a33a4ade13b284e82f869658b4de5",
"assets/assets/svg/arrow-downwards.svg": "22be0cf7f867c785796f56eef080472a",
"assets/assets/svg/arrow-left-up.svg": "0766aa24679c5d7d662704272f2a81b0",
"assets/assets/svg/arrow-up-right.svg": "f7e861cbb59668be344a4a851ac364fb",
"assets/assets/svg/arrow-up.svg": "5523adff5caea8d6764c5c17f19ff15b",
"assets/assets/svg/arrow-upwards.svg": "bbb500a9d61b4eedd475482f04a0d6f4",
"assets/assets/svg/drawer-icon.svg": "738b6dd0ad9bde3d539fc5fbb396df2a",
"assets/assets/svg/zuvonne-logo.svg": "62c393903401151e7770cb26fc1b571b",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "c0ad29d56cfe3890223c02da3c6e0448",
"assets/NOTICES": "ab50533f428ed1cc3cfa3470c300a046",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "ec67457326b7a42bd2a5e8b301bccc60",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "9c8c29c7d05c5dcb31523b492220aebf",
"/": "9c8c29c7d05c5dcb31523b492220aebf",
"main.dart.js": "654a94f20107e264f7deadc82d81a641",
"manifest.json": "7ecd61094baf3decde29b98f5addb27b",
"version.json": "e36403fa7c653cf88c65f28114e57768"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
