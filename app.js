import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "rumahku-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "profile",
  "theme": "default",
  "colorTheme": "green-bliss",
  "colorMode": "light",
  "site": {
    "name": "rumahku.com",
    "locale": "id",
    "tagline": "Merancang hunian yang tumbuh dari cara Anda hidup.",
    "seo": {
      "title": "Rumahku Studio — Arsitektur & Desain Interior",
      "description": "Rumahku Studio merancang rumah tinggal dan interior yang personal, fungsional, dan nyaman. Konsultasi arsitektur & desain interior bersama Rini Amarti.",
      "keywords": [
        "arsitektur",
        "desain interior",
        "rumah tinggal",
        "renovasi",
        "Rumahku Studio",
        "Rini Amarti"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "div#hero": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Hunian yang dirancang untuk hidup Anda",
              "description": "Rumahku Studio membantu Anda mewujudkan rumah yang nyaman, fungsional, dan personal melalui pendekatan arsitektur serta desain interior yang menyeluruh.",
              "imageUrl": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/kontak"
                }
              ]
            }
          ]
        },
        "div#about": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Ruang yang bercerita tentang penghuninya",
              "description": "Saya Rini Amarti, arsitek dan desainer interior di balik Rumahku Studio. Saya percaya bahwa rumah yang baik bukan hanya indah dipandang, tetapi juga mendukung kebiasaan, kebutuhan, dan cerita setiap penghuninya. Melalui rumahku.com, saya ingin berbagi karya dan proses di balik setiap hunian yang kami rancang.",
              "imageUrl": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
              "actions": []
            }
          ]
        },
        "section#benefits": {
          "content": {
            "p.eyebrow": {
              "content": "Mengapa Rumahku Studio"
            },
            "div#benefits": {
              "content": [
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Pendekatan personal"
                      },
                      "p.description": {
                        "content": "Setiap rancangan dimulai dari mendengarkan: bagaimana Anda tinggal, bekerja, dan berkumpul bersama keluarga."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Solusi menyeluruh"
                      },
                      "p.description": {
                        "content": "Dari tata ruang, material, hingga detail interior, semuanya dirancang agar saling mendukung."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Fungsional dan tahan lama"
                      },
                      "p.description": {
                        "content": "Kami memilih solusi yang tidak hanya cantik, tetapi juga mudah dirawat dan sesuai anggaran."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Proses yang transparan"
                      },
                      "p.description": {
                        "content": "Anda tahu tahapan, estimasi, dan keputusan penting di setiap langkah, tanpa kejutan di tengah jalan."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
                          "alt": ""
                        }
                      }
                    }
                  }
                }
              ]
            }
          }
        },
        "section#faq": {
          "content": {
            "h2.title": {
              "content": "Pertanyaan yang sering diajukan"
            },
            "div#faq": {
              "builder": "accordion",
              "isRoot": true,
              "config": {
                "appearance": "compact",
                "autoClose": true
              },
              "content": [
                {
                  "title": "Apakah bisa konsultasi sebelum punya lahan?",
                  "description": "Bisa. Kami membantu menilai kebutuhan ruang dan potensi lahan, termasuk memberi masukan sebelum Anda membeli properti."
                },
                {
                  "title": "Berapa lama proses desain?",
                  "description": "Untuk rumah tinggal, proses desain umumnya membutuhkan 6–12 minggu, tergantung luas, kompleksitas, dan kecepatan keputusan."
                },
                {
                  "title": "Apakah melayani renovasi?",
                  "description": "Ya. Kami menangani renovasi sebagian maupun menyeluruh, termasuk penataan ulang ruang agar lebih sesuai kebutuhan."
                },
                {
                  "title": "Bagaimana dengan anggaran?",
                  "description": "Anggaran dibahas sejak awal. Kami menyusun prioritas dan pilihan material agar hasil akhir tetap sesuai kemampuan Anda."
                },
                {
                  "title": "Apakah bisa desain jarak jauh?",
                  "description": "Bisa. Konsultasi dan presentasi dapat dilakukan online, dengan survei lokasi pada tahap tertentu."
                }
              ]
            }
          }
        },
        "div#cta": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Mari mulai membicarakan rumah Anda",
              "description": "Ceritakan kebutuhan, lahan, atau ruangan yang ingin Anda ubah. Kami akan membantu menerjemahkannya menjadi rancangan yang tepat.",
              "imageUrl": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/kontak"
                }
              ]
            }
          ]
        }
      },
      "modules": [
        "animations"
      ]
    },
    {
      "id": "services",
      "route": "/layanan",
      "label": "Layanan",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Layanan dari konsep hingga detail",
              "description": "Kami mendampingi Anda di setiap tahap, mulai dari memahami kebutuhan hingga memastikan hasil akhir sesuai rancangan.",
              "imageUrl": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
            }
          ]
        },
        "div#services": {
          "builder": "grid",
          "isRoot": true,
          "content": [
            {
              "title": "Desain Rumah Tinggal",
              "description": "Perancangan rumah baru dari konsep, tata ruang, tampak bangunan, hingga gambar kerja.",
              "imageUrl": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Desain Interior",
              "description": "Penataan ruang, pemilihan material, furniture, pencahayaan, dan dekorasi agar ruang terasa utuh.",
              "imageUrl": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Renovasi & Remodeling",
              "description": "Perubahan pada rumah lama untuk memperbaiki fungsi, kenyamanan, dan tampilan tanpa kehilangan karakter.",
              "imageUrl": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Konsultasi & Studi Kelayakan",
              "description": "Diskusi awal mengenai lahan, kebutuhan ruang, estimasi biaya, dan tahapan proyek sebelum memulai.",
              "imageUrl": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Pengawasan Berkala",
              "description": "Pendampingan di lapangan agar pelaksanaan sesuai gambar dan standar kualitas yang disepakati.",
              "imageUrl": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
            }
          ]
        }
      }
    },
    {
      "id": "portfolio",
      "route": "/portofolio",
      "label": "Portofolio",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Karya yang lahir dari kebutuhan nyata",
              "description": "Setiap proyek punya cerita dan tantangannya sendiri. Berikut beberapa contoh pendekatan kami dalam merancang hunian dan interior.",
              "imageUrl": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
            }
          ]
        },
        "div#portfolio": {
          "builder": "grid",
          "isRoot": true,
          "content": [
            {
              "title": "Rumah Tumbuh di Lahan Sempit",
              "description": "Rumah dua lantai dengan pencahayaan alami maksimal dan ruang keluarga yang menyatukan seluruh anggota keluarga.",
              "imageUrl": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Interior Hangat untuk Keluarga Muda",
              "description": "Palet kayu dan warna netral menghadirkan suasana tenang pada rumah berukuran sedang.",
              "imageUrl": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Renovasi Rumah Lama",
              "description": "Tata ruang dibuka ulang untuk menciptakan aliran udara dan pandangan yang lebih lega.",
              "imageUrl": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Dapur sebagai Pusat Rumah",
              "description": "Dapur dan ruang makan disatukan sebagai tempat berkumpul sehari-hari.",
              "imageUrl": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
            },
            {
              "title": "Kamar Tidur Utama yang Menenangkan",
              "description": "Pencahayaan lembut, material alami, dan penyimpanan tersembunyi untuk ruang istirahat yang tenang.",
              "imageUrl": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "contact",
      "route": "/kontak",
      "label": "Kontak",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Mari bicara tentang rumah Anda",
              "description": "Kirimkan cerita, foto lokasi, atau ide awal Anda ke saya@rumahku.com. Kami akan menghubungi Anda untuk menjadwalkan konsultasi awal. Studio kami berada di Jl. Matahari Merah No. 23, RT 05/RW 02, 16670.",
              "imageUrl": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80"
            }
          ]
        },
        "div#contact": {
          "builder": "form",
          "isRoot": true,
          "content": {
            "config": {
              "id": "contact"
            },
            "schema": []
          }
        }
      }
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycby2V7rVRzQ7ATgj4U5zHTBVYzwKWDGRj7R6Lth9FxpSXcTiVtRgvAYx3W30r3HvQDcI/exec",
      "params": {
        "apiKey": "CMSC1PA74cxKhXhws8NULF_f0RQ_6mBwidmJ"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycby2V7rVRzQ7ATgj4U5zHTBVYzwKWDGRj7R6Lth9FxpSXcTiVtRgvAYx3W30r3HvQDcI/exec",
      "params": {
        "apiKey": "CMSC1PA74cxKhXhws8NULF_f0RQ_6mBwidmJ"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "profile",
      "web-name": "rumahku.com",
      "web-reason": "menjadikan situs ini dimana orang mengenal saya melalui karya architecture dan design interior dalam membuat sebuah hunian",
      "web-author": "Rini Amarti",
      "contact-email": "saya@rumahku.com",
      "contact-company": "Rumahku Studio",
      "address-jalan": "jl. matahari merah no.23 rt05/rw02",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true
    },
    "generatedAt": "2026-12-19T05:24:09.389Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "key")) === "key" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by composite key: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byKey = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const key = String(homepageRow(row, "key") || "").trim();
    if (key) byKey[key] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byKey[entry.key];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}

/** Fills one catalogue list node from its Sheet; baked rows stay on failure/empty. */
async function catalogueHydrate(pages, specs, http) {
  if (!http || !Array.isArray(specs)) return;
  for (const spec of specs) {
    let payload;
    try {
      payload = await http.get(spec.query);
    } catch (error) {
      console.warn("[catalogue]", spec.query && spec.query.sheetName, error);
      continue;
    }
    if (!payload || payload.success === false || !Array.isArray(payload.data) || !payload.data.length) continue;
    const page = pages[spec.route];
    const node = page && page[spec.node];
    if (!node || typeof node !== "object") continue;
    node.content = spec.shape === "items" ? { items: payload.data } : spec.shape === "data" ? { data: payload.data } : payload.data;
  }
}


const assets = {
  modules: {
  "@aio-ui/accordion": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/accordion.js"),
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/form": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form.js"),
  "@aio-ui/form/validation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/validation-adapter.js"),
  "@aio-ui/grid": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/grid.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/input": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/input.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/message": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/message.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("accordion", () => ({ path: "@aio-ui/accordion" }));
registry.register("form", (data) => { const payload = data?.content ?? data; return { path: "@aio-ui/form", export: "FormBuilder", config: payload?.config, schema: payload?.schema ?? payload, modules: [{ id: "input", path: "@aio-ui/form", export: "inputFormAdapter" }, { id: "message", path: "@aio-ui/message", export: "messageFormAdapter" }, { id: "validation", path: "@aio-ui/form/validation-adapter", export: "validationFormAdapter" }] }; });
registry.register("grid", () => ({ path: "@aio-ui/grid" }));
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("message", () => ({ path: "@aio-ui/message" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
const HOMEPAGE_SEED = {"prefix":"aio:rumahku-com:0.3.4:2026-12-19T05:24:09.389Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSC1PA74cxKhXhws8NULF_f0RQ_6mBwidmJ"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"key":"menu:menu","component":"menu","name":"menu"},{"key":"section:hero","component":"section","name":"hero"},{"key":"section:hero:1","component":"section","name":"Hunian yang dirancang untuk hidup Anda","text":"Rumahku Studio membantu Anda mewujudkan rumah yang nyaman, fungsional, dan personal melalui pendekatan arsitektur serta desain interior yang menyeluruh.","imageUrl":"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"},{"key":"section:about","component":"section","name":"about"},{"key":"section:about:1","component":"section","name":"Ruang yang bercerita tentang penghuninya","text":"Saya Rini Amarti, arsitek dan desainer interior di balik Rumahku Studio. Saya percaya bahwa rumah yang baik bukan hanya indah dipandang, tetapi juga mendukung kebiasaan, kebutuhan, dan cerita setiap penghuninya. Melalui rumahku.com, saya ingin berbagi karya dan proses di balik setiap hunian yang kami rancang.","imageUrl":"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80"},{"key":"benefits","name":"benefits"},{"key":"benefits:eyebrow","name":"eyebrow","text":"Mengapa Rumahku Studio"},{"key":"benefits:benefits","name":"benefits"},{"key":"benefits:benefits:item:1","name":"item"},{"key":"benefits:benefits:item:1:title","name":"title","text":"Pendekatan personal"},{"key":"benefits:benefits:item:1:description","name":"description","text":"Setiap rancangan dimulai dari mendengarkan: bagaimana Anda tinggal, bekerja, dan berkumpul bersama keluarga."},{"key":"benefits:benefits:item:1:media","name":"media","imageUrl":"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"},{"key":"benefits:benefits:item:2","name":"item"},{"key":"benefits:benefits:item:2:title","name":"title","text":"Solusi menyeluruh"},{"key":"benefits:benefits:item:2:description","name":"description","text":"Dari tata ruang, material, hingga detail interior, semuanya dirancang agar saling mendukung."},{"key":"benefits:benefits:item:2:media","name":"media","imageUrl":"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"},{"key":"benefits:benefits:item:3","name":"item"},{"key":"benefits:benefits:item:3:title","name":"title","text":"Fungsional dan tahan lama"},{"key":"benefits:benefits:item:3:description","name":"description","text":"Kami memilih solusi yang tidak hanya cantik, tetapi juga mudah dirawat dan sesuai anggaran."},{"key":"benefits:benefits:item:3:media","name":"media","imageUrl":"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"},{"key":"benefits:benefits:item:4","name":"item"},{"key":"benefits:benefits:item:4:title","name":"title","text":"Proses yang transparan"},{"key":"benefits:benefits:item:4:description","name":"description","text":"Anda tahu tahapan, estimasi, dan keputusan penting di setiap langkah, tanpa kejutan di tengah jalan."},{"key":"benefits:benefits:item:4:media","name":"media","imageUrl":"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"},{"key":"faq","name":"faq"},{"key":"faq:title","name":"title","text":"Pertanyaan yang sering diajukan"},{"key":"accordion:faq","component":"accordion","name":"faq"},{"key":"accordion:faq:1","component":"accordion","name":"Apakah bisa konsultasi sebelum punya lahan?","text":"Bisa. Kami membantu menilai kebutuhan ruang dan potensi lahan, termasuk memberi masukan sebelum Anda membeli properti."},{"key":"accordion:faq:2","component":"accordion","name":"Berapa lama proses desain?","text":"Untuk rumah tinggal, proses desain umumnya membutuhkan 6–12 minggu, tergantung luas, kompleksitas, dan kecepatan keputusan."},{"key":"accordion:faq:3","component":"accordion","name":"Apakah melayani renovasi?","text":"Ya. Kami menangani renovasi sebagian maupun menyeluruh, termasuk penataan ulang ruang agar lebih sesuai kebutuhan."},{"key":"accordion:faq:4","component":"accordion","name":"Bagaimana dengan anggaran?","text":"Anggaran dibahas sejak awal. Kami menyusun prioritas dan pilihan material agar hasil akhir tetap sesuai kemampuan Anda."},{"key":"accordion:faq:5","component":"accordion","name":"Apakah bisa desain jarak jauh?","text":"Bisa. Konsultasi dan presentasi dapat dilakukan online, dengan survei lokasi pada tahap tertentu."},{"key":"section:cta","component":"section","name":"cta"},{"key":"section:cta:1","component":"section","name":"Mari mulai membicarakan rumah Anda","text":"Ceritakan kebutuhan, lahan, atau ruangan yang ingin Anda ubah. Kami akan membantu menerjemahkannya menjadi rancangan yang tepat.","imageUrl":"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80"}],"fields":[{"title":"key","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":34,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:rumahku-com:0.3.4:2026-12-19T05:24:09.389Z";
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSC1PA74cxKhXhws8NULF_f0RQ_6mBwidmJ"};
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });

/** A page's hash route: its path without slashes ('/produk' to 'produk'); home falls back to its id. */
const pageRoute = (page) => (String(page.route || "").split("/").filter(Boolean).join("/") || page.id).toLowerCase();
// A template page ('/produk/:id') is cloned per record at runtime and never answers a route on
// its own, so it stays out of the page map; every other key is the router's normalised form.
const pages = Object.fromEntries(
  PRESET.pages.filter((page) => !pageRoute(page).includes(":")).map((page) => [pageRoute(page), page.content]),
);
// Menu links route through the hash router: the menu builder's default onNavigate reports
// every link as already handled by the host, so its click handler stops before navigating.
const wireMenu = (content) => {
  const menu = content && content["div#menu"];
  if (menu && menu.builder === "menu") menu.config = Object.assign({}, menu.config, { onNavigate: () => false });
};
PRESET.pages.forEach((page) => wireMenu(page.content));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by composite key (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "key": "menu:menu",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero",
    "path": [
      "div#hero"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero:1",
    "path": [
      "div#hero",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  },
  {
    "key": "section:about",
    "path": [
      "div#about"
    ],
    "kind": "node"
  },
  {
    "key": "section:about:1",
    "path": [
      "div#about",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  },
  {
    "key": "benefits",
    "path": [
      "section#benefits"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:eyebrow",
    "path": [
      "section#benefits",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits",
    "path": [
      "section#benefits",
      "content",
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "faq",
    "path": [
      "section#faq"
    ],
    "kind": "node"
  },
  {
    "key": "faq:title",
    "path": [
      "section#faq",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "key": "accordion:faq",
    "path": [
      "section#faq",
      "content",
      "div#faq"
    ],
    "kind": "node"
  },
  {
    "key": "accordion:faq:1",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:2",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:3",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:4",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:5",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      4
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "section:cta",
    "path": [
      "div#cta"
    ],
    "kind": "node"
  },
  {
    "key": "section:cta:1",
    "path": [
      "div#cta",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);
const catalogueReady = Promise.resolve();


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "accordion",
      "menu",
      "section"
    ]
  },
  {
    "route": "layanan",
    "requires": [
      "grid",
      "menu",
      "section"
    ]
  },
  {
    "route": "portofolio",
    "requires": [
      "grid",
      "menu",
      "section"
    ]
  },
  {
    "route": "kontak",
    "requires": [
      "form",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

class SiteRouter extends HashRouter {
  parseUrlHash() {
    const [path, query] = window.location.hash.split("?");
    const theme = new URLSearchParams(query || "").get("theme")
      || this._normalizeTheme(localStorage.getItem("active_theme")) || this.currentThemeId || "default";
    const route = this._path(path);
    if (!route) return this.redirect(this.defaultRoute, theme);
    if (!pages[route]) return this._miss(route, theme);
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    return { route, theme, fragment: "" };
  }

  navigate(routeId, themeId, fragmentId = "") {
    const route = this._path(routeId);
    const theme = this._normalizeTheme(themeId) || this.currentThemeId || "default";
    if (!pages[route]) return this._miss(route, theme);
    const state = { route, theme, fragment: String(fragmentId || "").replace(/^#/, "") };
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    window.history.pushState(null, "", this._buildHash(state));
    this.onRouteChanged(state);
  }

  /** Hash path → route key; lower case, as AioApp normalises every route key. */
  _path(value) {
    const raw = String(value || "").trim().replace(/^#/, "");
    let decoded = raw;
    try { decoded = decodeURIComponent(raw); } catch (error) { /* keep the raw path */ }
    return decoded.split("/").filter(Boolean).join("/").toLowerCase();
  }

  /** Unknown route: a stale detail link lands on its list, a bare anchor scrolls the default page. */
  _miss(route, theme) {
    const base = route.split("/")[0];
    const target = route.includes("/") && pages[base] ? base : this.defaultRoute;
    return this.redirect(target, theme, route.includes("/") ? "" : route);
  }
}

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;
await catalogueReady;

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0] ? pageRoute(PRESET.pages[0]) : undefined,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(SiteRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
