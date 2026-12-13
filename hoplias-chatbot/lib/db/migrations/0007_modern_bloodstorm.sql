CREATE TABLE "HopliasApiServiceToken" (
	"id" uuid DEFAULT gen_random_uuid() NOT NULL,
	"token" text NOT NULL,
	"expiresIn" text NOT NULL,
	"userId" uuid NOT NULL,
	"createdAt" timestamp NOT NULL,
	CONSTRAINT "HopliasApiServiceToken_id_pk" PRIMARY KEY("id")
);
