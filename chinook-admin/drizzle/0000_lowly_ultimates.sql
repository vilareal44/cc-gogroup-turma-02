-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "Artist" (
	"ArtistId" integer PRIMARY KEY NOT NULL,
	"Name" varchar(120)
);
--> statement-breakpoint
CREATE TABLE "Album" (
	"AlbumId" integer PRIMARY KEY NOT NULL,
	"Title" varchar(160) NOT NULL,
	"ArtistId" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Employee" (
	"EmployeeId" integer PRIMARY KEY NOT NULL,
	"LastName" varchar(20) NOT NULL,
	"FirstName" varchar(20) NOT NULL,
	"Title" varchar(30),
	"ReportsTo" integer,
	"BirthDate" timestamp,
	"HireDate" timestamp,
	"Address" varchar(70),
	"City" varchar(40),
	"State" varchar(40),
	"Country" varchar(40),
	"PostalCode" varchar(10),
	"Phone" varchar(24),
	"Fax" varchar(24),
	"Email" varchar(60)
);
--> statement-breakpoint
CREATE TABLE "Customer" (
	"CustomerId" integer PRIMARY KEY NOT NULL,
	"FirstName" varchar(40) NOT NULL,
	"LastName" varchar(20) NOT NULL,
	"Company" varchar(80),
	"Address" varchar(70),
	"City" varchar(40),
	"State" varchar(40),
	"Country" varchar(40),
	"PostalCode" varchar(10),
	"Phone" varchar(24),
	"Fax" varchar(24),
	"Email" varchar(60) NOT NULL,
	"SupportRepId" integer
);
--> statement-breakpoint
CREATE TABLE "Invoice" (
	"InvoiceId" integer PRIMARY KEY NOT NULL,
	"CustomerId" integer NOT NULL,
	"InvoiceDate" timestamp NOT NULL,
	"BillingAddress" varchar(70),
	"BillingCity" varchar(40),
	"BillingState" varchar(40),
	"BillingCountry" varchar(40),
	"BillingPostalCode" varchar(10),
	"Total" numeric(10, 2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "InvoiceLine" (
	"InvoiceLineId" integer PRIMARY KEY NOT NULL,
	"InvoiceId" integer NOT NULL,
	"TrackId" integer NOT NULL,
	"UnitPrice" numeric(10, 2) NOT NULL,
	"Quantity" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Track" (
	"TrackId" integer PRIMARY KEY NOT NULL,
	"Name" varchar(200) NOT NULL,
	"AlbumId" integer,
	"MediaTypeId" integer NOT NULL,
	"GenreId" integer,
	"Composer" varchar(220),
	"Milliseconds" integer NOT NULL,
	"Bytes" integer,
	"UnitPrice" numeric(10, 2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Playlist" (
	"PlaylistId" integer PRIMARY KEY NOT NULL,
	"Name" varchar(120)
);
--> statement-breakpoint
CREATE TABLE "Genre" (
	"GenreId" integer PRIMARY KEY NOT NULL,
	"Name" varchar(120)
);
--> statement-breakpoint
CREATE TABLE "MediaType" (
	"MediaTypeId" integer PRIMARY KEY NOT NULL,
	"Name" varchar(120)
);
--> statement-breakpoint
CREATE TABLE "PlaylistTrack" (
	"PlaylistId" integer NOT NULL,
	"TrackId" integer NOT NULL,
	CONSTRAINT "PK_PlaylistTrack" PRIMARY KEY("PlaylistId","TrackId")
);
--> statement-breakpoint
ALTER TABLE "Album" ADD CONSTRAINT "FK_AlbumArtistId" FOREIGN KEY ("ArtistId") REFERENCES "public"."Artist"("ArtistId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Employee" ADD CONSTRAINT "FK_EmployeeReportsTo" FOREIGN KEY ("ReportsTo") REFERENCES "public"."Employee"("EmployeeId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Customer" ADD CONSTRAINT "FK_CustomerSupportRepId" FOREIGN KEY ("SupportRepId") REFERENCES "public"."Employee"("EmployeeId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Invoice" ADD CONSTRAINT "FK_InvoiceCustomerId" FOREIGN KEY ("CustomerId") REFERENCES "public"."Customer"("CustomerId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "InvoiceLine" ADD CONSTRAINT "FK_InvoiceLineInvoiceId" FOREIGN KEY ("InvoiceId") REFERENCES "public"."Invoice"("InvoiceId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "InvoiceLine" ADD CONSTRAINT "FK_InvoiceLineTrackId" FOREIGN KEY ("TrackId") REFERENCES "public"."Track"("TrackId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Track" ADD CONSTRAINT "FK_TrackAlbumId" FOREIGN KEY ("AlbumId") REFERENCES "public"."Album"("AlbumId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Track" ADD CONSTRAINT "FK_TrackGenreId" FOREIGN KEY ("GenreId") REFERENCES "public"."Genre"("GenreId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Track" ADD CONSTRAINT "FK_TrackMediaTypeId" FOREIGN KEY ("MediaTypeId") REFERENCES "public"."MediaType"("MediaTypeId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "PlaylistTrack" ADD CONSTRAINT "FK_PlaylistTrackPlaylistId" FOREIGN KEY ("PlaylistId") REFERENCES "public"."Playlist"("PlaylistId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "PlaylistTrack" ADD CONSTRAINT "FK_PlaylistTrackTrackId" FOREIGN KEY ("TrackId") REFERENCES "public"."Track"("TrackId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "IFK_AlbumArtistId" ON "Album" USING btree ("ArtistId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_EmployeeReportsTo" ON "Employee" USING btree ("ReportsTo" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_CustomerSupportRepId" ON "Customer" USING btree ("SupportRepId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_InvoiceCustomerId" ON "Invoice" USING btree ("CustomerId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_InvoiceLineInvoiceId" ON "InvoiceLine" USING btree ("InvoiceId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_InvoiceLineTrackId" ON "InvoiceLine" USING btree ("TrackId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_TrackAlbumId" ON "Track" USING btree ("AlbumId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_TrackGenreId" ON "Track" USING btree ("GenreId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_TrackMediaTypeId" ON "Track" USING btree ("MediaTypeId" int4_ops);--> statement-breakpoint
CREATE INDEX "IFK_PlaylistTrackTrackId" ON "PlaylistTrack" USING btree ("TrackId" int4_ops);
*/