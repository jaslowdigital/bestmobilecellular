import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const carriers = pgTable("carriers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // "MNO", "MVNO", "Regional"
  hostNetwork: text("host_network"), // "Verizon", "T-Mobile", "AT&T", null for MNOs
  description: text("description"),
  website: text("website"),
  affiliateUrl: text("affiliate_url"),
  commission: text("commission"), // Commission structure as text
  logo: text("logo"), // URL or icon class
  networkColor: text("network_color").default("#3B82F6"),
});

export const wirelessPlans = pgTable("wireless_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  carrierId: varchar("carrier_id").notNull().references(() => carriers.id),
  name: text("name").notNull(),
  price: integer("price").notNull(), // Price in cents
  originalPrice: integer("original_price"), // For promotional pricing
  dataAmount: text("data_amount").notNull(), // "1GB", "Unlimited", etc.
  isUnlimited: boolean("is_unlimited").default(false),
  networkType: text("network_type").notNull(), // "5G", "4G LTE", "6G Ready"
  features: jsonb("features").$type<string[]>().default([]),
  restrictions: jsonb("restrictions").$type<string[]>().default([]),
  isPromotional: boolean("is_promotional").default(false),
  promotionalNote: text("promotional_note"),
  contractRequired: boolean("contract_required").default(false),
  contractLength: text("contract_length"), // "None", "Annual", "2 Year"
  hotspotIncluded: boolean("hotspot_included").default(false),
  hotspotDetails: text("hotspot_details"),
  affiliateUrl: text("affiliate_url").notNull(),
  priority: integer("priority").default(0), // For sorting featured plans
});

export const regions = pgTable("regions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  zipCode: text("zip_code").notNull(),
  state: text("state").notNull(),
  city: text("city").notNull(),
  verizonCoverage: integer("verizon_coverage").default(0), // 0-100
  tmobileCoverage: integer("tmobile_coverage").default(0),
  attCoverage: integer("att_coverage").default(0),
});

export const affiliateTracking = pgTable("affiliate_tracking", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  carrierId: varchar("carrier_id").notNull().references(() => carriers.id),
  planId: varchar("plan_id").references(() => wirelessPlans.id),
  clickCount: integer("click_count").default(0),
  conversions: integer("conversions").default(0),
  revenue: integer("revenue").default(0), // Revenue in cents
  lastClicked: text("last_clicked"), // ISO date string
});

export const insertCarrierSchema = createInsertSchema(carriers).omit({
  id: true,
});

export const insertWirelessPlanSchema = createInsertSchema(wirelessPlans).omit({
  id: true,
});

export const insertRegionSchema = createInsertSchema(regions).omit({
  id: true,
});

export const insertAffiliateTrackingSchema = createInsertSchema(affiliateTracking).omit({
  id: true,
});

export type InsertCarrier = z.infer<typeof insertCarrierSchema>;
export type Carrier = typeof carriers.$inferSelect;

export type InsertWirelessPlan = z.infer<typeof insertWirelessPlanSchema>;
export type WirelessPlan = typeof wirelessPlans.$inferSelect;

export type InsertRegion = z.infer<typeof insertRegionSchema>;
export type Region = typeof regions.$inferSelect;

export type InsertAffiliateTracking = z.infer<typeof insertAffiliateTrackingSchema>;
export type AffiliateTracking = typeof affiliateTracking.$inferSelect;

// Extended types for API responses
export type CarrierWithPlans = Carrier & {
  plans: WirelessPlan[];
};

export type PlanWithCarrier = WirelessPlan & {
  carrier: Carrier;
};
