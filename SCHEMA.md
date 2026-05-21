# Database Schema — Chinook (Neon Postgres)

Connection: `DATABASE_URL` → `postgresql://neondb_owner:***@ep-dawn-dream-ac8wm33w.sa-east-1.aws.neon.tech/neondb`

Schema: `public`. All identifiers are PascalCase, so **double-quote them in SQL** (e.g. `SELECT "BillingCountry" FROM "Invoice"`).

This is the classic [Chinook](https://github.com/lerocha/chinook-database) sample dataset (digital music store: artists → albums → tracks → invoices).

## Tables at a glance

| Table | Rows | PK | Purpose |
|---|---:|---|---|
| `Artist` | 275 | `ArtistId` | Music artists / bands |
| `Album` | 347 | `AlbumId` | Albums, each tied to one `Artist` |
| `Genre` | 25 | `GenreId` | Track genres (Rock, Jazz, …) |
| `MediaType` | 5 | `MediaTypeId` | File format (MPEG, AAC, …) |
| `Track` | 3 503 | `TrackId` | Individual songs (priced per unit) |
| `Playlist` | 18 | `PlaylistId` | Named playlists |
| `PlaylistTrack` | 8 715 | (`PlaylistId`, `TrackId`) | M:N join Playlist ↔ Track |
| `Employee` | 8 | `EmployeeId` | Staff (self-referencing manager chain) |
| `Customer` | 59 | `CustomerId` | Buyers, each linked to a support rep (`Employee`) |
| `Invoice` | 412 | `InvoiceId` | Sales headers, with billing address + total |
| `InvoiceLine` | 2 240 | `InvoiceLineId` | Sales line items: which `Track` was billed |

## Relationships (FKs)

```
Artist ──< Album ──< Track >── Genre
                       │
                       └── MediaType

Track >──< Playlist     (via PlaylistTrack)

Employee ──< Employee       (ReportsTo, self-FK)
Employee ──< Customer       (Customer.SupportRepId)
Customer ──< Invoice ──< InvoiceLine >── Track
```

Detailed FK list:

| From | Column | → To | Column |
|---|---|---|---|
| `Album` | `ArtistId` | `Artist` | `ArtistId` |
| `Track` | `AlbumId` | `Album` | `AlbumId` |
| `Track` | `GenreId` | `Genre` | `GenreId` |
| `Track` | `MediaTypeId` | `MediaType` | `MediaTypeId` |
| `PlaylistTrack` | `PlaylistId` | `Playlist` | `PlaylistId` |
| `PlaylistTrack` | `TrackId` | `Track` | `TrackId` |
| `Employee` | `ReportsTo` | `Employee` | `EmployeeId` |
| `Customer` | `SupportRepId` | `Employee` | `EmployeeId` |
| `Invoice` | `CustomerId` | `Customer` | `CustomerId` |
| `InvoiceLine` | `InvoiceId` | `Invoice` | `InvoiceId` |
| `InvoiceLine` | `TrackId` | `Track` | `TrackId` |

## Column reference

### `Artist`
| Column | Type | Null | Notes |
|---|---|---|---|
| `ArtistId` | integer | NO | PK |
| `Name` | varchar(120) | YES | |

### `Album`
| Column | Type | Null | Notes |
|---|---|---|---|
| `AlbumId` | integer | NO | PK |
| `Title` | varchar(160) | NO | |
| `ArtistId` | integer | NO | FK → `Artist` |

### `Genre`
| Column | Type | Null | Notes |
|---|---|---|---|
| `GenreId` | integer | NO | PK |
| `Name` | varchar(120) | YES | |

### `MediaType`
| Column | Type | Null | Notes |
|---|---|---|---|
| `MediaTypeId` | integer | NO | PK |
| `Name` | varchar(120) | YES | |

### `Track`
| Column | Type | Null | Notes |
|---|---|---|---|
| `TrackId` | integer | NO | PK |
| `Name` | varchar(200) | NO | |
| `AlbumId` | integer | YES | FK → `Album` |
| `MediaTypeId` | integer | NO | FK → `MediaType` |
| `GenreId` | integer | YES | FK → `Genre` |
| `Composer` | varchar(220) | YES | |
| `Milliseconds` | integer | NO | duration |
| `Bytes` | integer | YES | file size |
| `UnitPrice` | numeric | NO | catalog price |

### `Playlist`
| Column | Type | Null | Notes |
|---|---|---|---|
| `PlaylistId` | integer | NO | PK |
| `Name` | varchar(120) | YES | |

### `PlaylistTrack`
| Column | Type | Null | Notes |
|---|---|---|---|
| `PlaylistId` | integer | NO | PK part, FK → `Playlist` |
| `TrackId` | integer | NO | PK part, FK → `Track` |

### `Employee`
| Column | Type | Null | Notes |
|---|---|---|---|
| `EmployeeId` | integer | NO | PK |
| `LastName` | varchar(20) | NO | |
| `FirstName` | varchar(20) | NO | |
| `Title` | varchar(30) | YES | job title |
| `ReportsTo` | integer | YES | FK → `Employee` (manager) |
| `BirthDate` | timestamp | YES | |
| `HireDate` | timestamp | YES | |
| `Address` | varchar(70) | YES | |
| `City` | varchar(40) | YES | |
| `State` | varchar(40) | YES | |
| `Country` | varchar(40) | YES | |
| `PostalCode` | varchar(10) | YES | |
| `Phone` | varchar(24) | YES | |
| `Fax` | varchar(24) | YES | |
| `Email` | varchar(60) | YES | |

### `Customer`
| Column | Type | Null | Notes |
|---|---|---|---|
| `CustomerId` | integer | NO | PK |
| `FirstName` | varchar(40) | NO | |
| `LastName` | varchar(20) | NO | |
| `Company` | varchar(80) | YES | |
| `Address` | varchar(70) | YES | |
| `City` | varchar(40) | YES | |
| `State` | varchar(40) | YES | |
| `Country` | varchar(40) | YES | |
| `PostalCode` | varchar(10) | YES | |
| `Phone` | varchar(24) | YES | |
| `Fax` | varchar(24) | YES | |
| `Email` | varchar(60) | NO | |
| `SupportRepId` | integer | YES | FK → `Employee` |

### `Invoice`
| Column | Type | Null | Notes |
|---|---|---|---|
| `InvoiceId` | integer | NO | PK |
| `CustomerId` | integer | NO | FK → `Customer` |
| `InvoiceDate` | timestamp | NO | |
| `BillingAddress` | varchar(70) | YES | |
| `BillingCity` | varchar(40) | YES | |
| `BillingState` | varchar(40) | YES | |
| `BillingCountry` | varchar(40) | YES | used for revenue-by-country |
| `BillingPostalCode` | varchar(10) | YES | |
| `Total` | numeric | NO | invoice total (sum of lines) |

### `InvoiceLine`
| Column | Type | Null | Notes |
|---|---|---|---|
| `InvoiceLineId` | integer | NO | PK |
| `InvoiceId` | integer | NO | FK → `Invoice` |
| `TrackId` | integer | NO | FK → `Track` |
| `UnitPrice` | numeric | NO | price at sale time |
| `Quantity` | integer | NO | |

## Common query patterns

```sql
-- Revenue by country
SELECT "BillingCountry", SUM("Total") AS revenue
FROM "Invoice"
GROUP BY "BillingCountry"
ORDER BY revenue DESC;

-- Top-selling tracks
SELECT t."Name", SUM(il."Quantity") AS units, SUM(il."UnitPrice" * il."Quantity") AS revenue
FROM "InvoiceLine" il
JOIN "Track" t ON t."TrackId" = il."TrackId"
GROUP BY t."TrackId", t."Name"
ORDER BY revenue DESC
LIMIT 10;

-- Genre revenue
SELECT g."Name", SUM(il."UnitPrice" * il."Quantity") AS revenue
FROM "InvoiceLine" il
JOIN "Track" t ON t."TrackId" = il."TrackId"
JOIN "Genre" g ON g."GenreId" = t."GenreId"
GROUP BY g."Name"
ORDER BY revenue DESC;

-- Customer with their support rep
SELECT c."FirstName" || ' ' || c."LastName" AS customer,
       e."FirstName" || ' ' || e."LastName" AS rep
FROM "Customer" c
LEFT JOIN "Employee" e ON e."EmployeeId" = c."SupportRepId";
```

## Notes / gotchas

- Identifiers are case-sensitive in Postgres because they were quoted at creation time — **always quote them**.
- `Invoice.Total` is denormalized; it should equal `SUM(InvoiceLine.UnitPrice * InvoiceLine.Quantity)` for the invoice, but trust the source-of-truth lines if they ever diverge.
- `Track.UnitPrice` (catalog) and `InvoiceLine.UnitPrice` (at sale) are stored separately — use the line price for historical revenue.
- `Track.AlbumId` and `Track.GenreId` are nullable; outer-join when you need every track.
- Row counts above are a snapshot — re-run `SELECT COUNT(*) FROM "<Table>"` to refresh.
