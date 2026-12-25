# Architecture

```
Browser (React + Vite, Leaflet map)
  Home / Districts / Profile / Compare / Analytics / Data & Indices /
  Schemes / Infrastructure / History & Culture / Directory / Reports / About
        |  HTTP JSON (/api, proxied in dev)
Flask REST API
˜XÚÙ[™Ø\œJBˆ\ÝšXÝÈ0­È[™XØ]ÜœÈ0­È›Ú™XÝÈ0­È˜XÚ[]Y\È0­ÈÙ™šXÚX[È0­ÂˆÛÛ\\™H0­ÈÛÝ\˜Ù\È0­È[˜[]XÜÈ
Ý]ËØÛÜœ™[][Û‹ÒËSYX[œÊH0­ÈÛÜœ™XÝ[ÛœÂˆ”ÔS]H
›ÝÝ\JHOˆÜÝÜ™TÔS' + PostGIS (later)
Data: official files -> data/raw -> cleaning -> validation -> data/processed -> DB
Analysis: pandas / scikit-learn scripts in analysis/
```

2D map first: cheaper, testable, sufficient for navigation. Evaluate 3D only
after the map-to-profile flow works; check provider pricing, terms and India
coverage, and keep the 2D fallback. Pilot pins are headquarters points, not
map boundaries â€” replace with a licensed official boundary GeoJSON and a
name/code crosswalk before polygon selection.
