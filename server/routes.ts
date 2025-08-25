import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage, type PlanFilters } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all carriers
  app.get("/api/carriers", async (req, res) => {
    try {
      const carriers = await storage.getCarriers();
      res.json(carriers);
    } catch (error) {
      console.error("Error fetching carriers:", error);
      res.status(500).json({ message: "Failed to fetch carriers" });
    }
  });

  // Get carriers with their plans
  app.get("/api/carriers/with-plans", async (req, res) => {
    try {
      const carriersWithPlans = await storage.getCarriersWithPlans();
      res.json(carriersWithPlans);
    } catch (error) {
      console.error("Error fetching carriers with plans:", error);
      res.status(500).json({ message: "Failed to fetch carriers with plans" });
    }
  });

  // Get all plans
  app.get("/api/plans", async (req, res) => {
    try {
      const plans = await storage.getPlansWithCarriers();
      res.json(plans);
    } catch (error) {
      console.error("Error fetching plans:", error);
      res.status(500).json({ message: "Failed to fetch plans" });
    }
  });

  // Get filtered plans
  app.post("/api/plans/filter", async (req, res) => {
    try {
      const filterSchema = z.object({
        priceMin: z.number().optional(),
        priceMax: z.number().optional(),
        dataAmounts: z.array(z.string()).optional(),
        networkTypes: z.array(z.string()).optional(),
        carrierTypes: z.array(z.string()).optional(),
        hostNetworks: z.array(z.string()).optional(),
        isUnlimited: z.boolean().optional(),
        contractRequired: z.boolean().optional(),
        sortBy: z.enum(['price', 'data', 'popularity']).optional(),
        sortOrder: z.enum(['asc', 'desc']).optional(),
      });

      const filters = filterSchema.parse(req.body);
      const plans = await storage.getFilteredPlans(filters);
      res.json(plans);
    } catch (error) {
      console.error("Error filtering plans:", error);
      res.status(400).json({ message: "Invalid filter parameters" });
    }
  });

  // Search plans
  app.get("/api/plans/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query required" });
      }

      const allPlans = await storage.getPlansWithCarriers();
      const searchResults = allPlans.filter(plan => 
        plan.name.toLowerCase().includes(query.toLowerCase()) ||
        plan.carrier.name.toLowerCase().includes(query.toLowerCase()) ||
        plan.dataAmount.toLowerCase().includes(query.toLowerCase()) ||
        plan.networkType.toLowerCase().includes(query.toLowerCase())
      );

      res.json(searchResults);
    } catch (error) {
      console.error("Error searching plans:", error);
      res.status(500).json({ message: "Failed to search plans" });
    }
  });

  // Get coverage by ZIP code
  app.get("/api/coverage/:zipCode", async (req, res) => {
    try {
      const { zipCode } = req.params;
      let region = await storage.getRegionByZip(zipCode);
      
      if (!region) {
        // Create mock coverage data for demo
        // In production, this would integrate with actual coverage APIs
        region = await storage.createRegion({
          zipCode,
          state: "CA", // Would be determined by ZIP lookup service
          city: "Sample City",
          verizonCoverage: Math.floor(Math.random() * 20) + 80, // 80-100%
          tmobileCoverage: Math.floor(Math.random() * 20) + 75, // 75-95%
          attCoverage: Math.floor(Math.random() * 20) + 70, // 70-90%
        });
      }

      res.json(region);
    } catch (error) {
      console.error("Error fetching coverage:", error);
      res.status(500).json({ message: "Failed to fetch coverage data" });
    }
  });

  // Track affiliate click
  app.post("/api/affiliate/track", async (req, res) => {
    try {
      const trackingSchema = z.object({
        carrierId: z.string(),
        planId: z.string().optional(),
      });

      const { carrierId, planId } = trackingSchema.parse(req.body);
      await storage.trackAffiliateClick(carrierId, planId);
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error tracking affiliate click:", error);
      res.status(400).json({ message: "Invalid tracking parameters" });
    }
  });

  // Get affiliate stats (for admin/analytics)
  app.get("/api/affiliate/stats", async (req, res) => {
    try {
      const stats = await storage.getAffiliateStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching affiliate stats:", error);
      res.status(500).json({ message: "Failed to fetch affiliate stats" });
    }
  });

  // Get plan recommendations based on usage patterns
  app.post("/api/plans/recommend", async (req, res) => {
    try {
      const recommendationSchema = z.object({
        dataUsage: z.enum(['less-than-1gb', '1-5gb', '5-15gb', '15gb-plus', 'unlimited']),
        budget: z.enum(['0-15', '16-30', '31-50', '50-plus']),
        primaryUse: z.enum(['basic', 'social-media', 'streaming', 'business', 'heavy-data']),
      });

      const { dataUsage, budget, primaryUse } = recommendationSchema.parse(req.body);
      
      // Build filters based on requirements
      const filters: PlanFilters = {
        sortBy: 'price',
        sortOrder: 'asc'
      };

      // Set price range based on budget
      switch (budget) {
        case '0-15':
          filters.priceMax = 1500; // $15 in cents
          break;
        case '16-30':
          filters.priceMin = 1501;
          filters.priceMax = 3000;
          break;
        case '31-50':
          filters.priceMin = 3001;
          filters.priceMax = 5000;
          break;
        case '50-plus':
          filters.priceMin = 5001;
          break;
      }

      // Set data requirements
      if (dataUsage === 'unlimited') {
        filters.isUnlimited = true;
      }

      const recommendations = await storage.getFilteredPlans(filters);
      
      // Limit to top 5 recommendations
      res.json(recommendations.slice(0, 5));
    } catch (error) {
      console.error("Error generating recommendations:", error);
      res.status(400).json({ message: "Invalid recommendation parameters" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
