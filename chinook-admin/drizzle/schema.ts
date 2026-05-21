import { pgTable, integer, varchar, index, foreignKey, timestamp, numeric, primaryKey } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const artist = pgTable("Artist", {
	artistId: integer("ArtistId").primaryKey().notNull(),
	name: varchar("Name", { length: 120 }),
});

export const album = pgTable("Album", {
	albumId: integer("AlbumId").primaryKey().notNull(),
	title: varchar("Title", { length: 160 }).notNull(),
	artistId: integer("ArtistId").notNull(),
}, (table) => [
	index("IFK_AlbumArtistId").using("btree", table.artistId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.artistId],
			foreignColumns: [artist.artistId],
			name: "FK_AlbumArtistId"
		}),
]);

export const employee = pgTable("Employee", {
	employeeId: integer("EmployeeId").primaryKey().notNull(),
	lastName: varchar("LastName", { length: 20 }).notNull(),
	firstName: varchar("FirstName", { length: 20 }).notNull(),
	title: varchar("Title", { length: 30 }),
	reportsTo: integer("ReportsTo"),
	birthDate: timestamp("BirthDate", { mode: 'string' }),
	hireDate: timestamp("HireDate", { mode: 'string' }),
	address: varchar("Address", { length: 70 }),
	city: varchar("City", { length: 40 }),
	state: varchar("State", { length: 40 }),
	country: varchar("Country", { length: 40 }),
	postalCode: varchar("PostalCode", { length: 10 }),
	phone: varchar("Phone", { length: 24 }),
	fax: varchar("Fax", { length: 24 }),
	email: varchar("Email", { length: 60 }),
}, (table) => [
	index("IFK_EmployeeReportsTo").using("btree", table.reportsTo.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.reportsTo],
			foreignColumns: [table.employeeId],
			name: "FK_EmployeeReportsTo"
		}),
]);

export const customer = pgTable("Customer", {
	customerId: integer("CustomerId").primaryKey().notNull(),
	firstName: varchar("FirstName", { length: 40 }).notNull(),
	lastName: varchar("LastName", { length: 20 }).notNull(),
	company: varchar("Company", { length: 80 }),
	address: varchar("Address", { length: 70 }),
	city: varchar("City", { length: 40 }),
	state: varchar("State", { length: 40 }),
	country: varchar("Country", { length: 40 }),
	postalCode: varchar("PostalCode", { length: 10 }),
	phone: varchar("Phone", { length: 24 }),
	fax: varchar("Fax", { length: 24 }),
	email: varchar("Email", { length: 60 }).notNull(),
	supportRepId: integer("SupportRepId"),
}, (table) => [
	index("IFK_CustomerSupportRepId").using("btree", table.supportRepId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.supportRepId],
			foreignColumns: [employee.employeeId],
			name: "FK_CustomerSupportRepId"
		}),
]);

export const invoice = pgTable("Invoice", {
	invoiceId: integer("InvoiceId").primaryKey().notNull(),
	customerId: integer("CustomerId").notNull(),
	invoiceDate: timestamp("InvoiceDate", { mode: 'string' }).notNull(),
	billingAddress: varchar("BillingAddress", { length: 70 }),
	billingCity: varchar("BillingCity", { length: 40 }),
	billingState: varchar("BillingState", { length: 40 }),
	billingCountry: varchar("BillingCountry", { length: 40 }),
	billingPostalCode: varchar("BillingPostalCode", { length: 10 }),
	total: numeric("Total", { precision: 10, scale:  2 }).notNull(),
}, (table) => [
	index("IFK_InvoiceCustomerId").using("btree", table.customerId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.customerId],
			foreignColumns: [customer.customerId],
			name: "FK_InvoiceCustomerId"
		}),
]);

export const invoiceLine = pgTable("InvoiceLine", {
	invoiceLineId: integer("InvoiceLineId").primaryKey().notNull(),
	invoiceId: integer("InvoiceId").notNull(),
	trackId: integer("TrackId").notNull(),
	unitPrice: numeric("UnitPrice", { precision: 10, scale:  2 }).notNull(),
	quantity: integer("Quantity").notNull(),
}, (table) => [
	index("IFK_InvoiceLineInvoiceId").using("btree", table.invoiceId.asc().nullsLast().op("int4_ops")),
	index("IFK_InvoiceLineTrackId").using("btree", table.trackId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.invoiceId],
			foreignColumns: [invoice.invoiceId],
			name: "FK_InvoiceLineInvoiceId"
		}),
	foreignKey({
			columns: [table.trackId],
			foreignColumns: [track.trackId],
			name: "FK_InvoiceLineTrackId"
		}),
]);

export const track = pgTable("Track", {
	trackId: integer("TrackId").primaryKey().notNull(),
	name: varchar("Name", { length: 200 }).notNull(),
	albumId: integer("AlbumId"),
	mediaTypeId: integer("MediaTypeId").notNull(),
	genreId: integer("GenreId"),
	composer: varchar("Composer", { length: 220 }),
	milliseconds: integer("Milliseconds").notNull(),
	bytes: integer("Bytes"),
	unitPrice: numeric("UnitPrice", { precision: 10, scale:  2 }).notNull(),
}, (table) => [
	index("IFK_TrackAlbumId").using("btree", table.albumId.asc().nullsLast().op("int4_ops")),
	index("IFK_TrackGenreId").using("btree", table.genreId.asc().nullsLast().op("int4_ops")),
	index("IFK_TrackMediaTypeId").using("btree", table.mediaTypeId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.albumId],
			foreignColumns: [album.albumId],
			name: "FK_TrackAlbumId"
		}),
	foreignKey({
			columns: [table.genreId],
			foreignColumns: [genre.genreId],
			name: "FK_TrackGenreId"
		}),
	foreignKey({
			columns: [table.mediaTypeId],
			foreignColumns: [mediaType.mediaTypeId],
			name: "FK_TrackMediaTypeId"
		}),
]);

export const playlist = pgTable("Playlist", {
	playlistId: integer("PlaylistId").primaryKey().notNull(),
	name: varchar("Name", { length: 120 }),
});

export const genre = pgTable("Genre", {
	genreId: integer("GenreId").primaryKey().notNull(),
	name: varchar("Name", { length: 120 }),
});

export const mediaType = pgTable("MediaType", {
	mediaTypeId: integer("MediaTypeId").primaryKey().notNull(),
	name: varchar("Name", { length: 120 }),
});

export const playlistTrack = pgTable("PlaylistTrack", {
	playlistId: integer("PlaylistId").notNull(),
	trackId: integer("TrackId").notNull(),
}, (table) => [
	index("IFK_PlaylistTrackTrackId").using("btree", table.trackId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.playlistId],
			foreignColumns: [playlist.playlistId],
			name: "FK_PlaylistTrackPlaylistId"
		}),
	foreignKey({
			columns: [table.trackId],
			foreignColumns: [track.trackId],
			name: "FK_PlaylistTrackTrackId"
		}),
	primaryKey({ columns: [table.playlistId, table.trackId], name: "PK_PlaylistTrack"}),
]);
