/**
 * Configuration utilities for the Metabase MCP Server
 */

import { MetabaseConfig } from "../types/metabase.js";

/**
 * Load configuration from environment variables
 */
export function loadConfig(): MetabaseConfig {
  const url = process.env.METABASE_URL || "https://metabase.example.com";
  const username = process.env.METABASE_USERNAME;
  const password = process.env.METABASE_PASSWORD;
  const apiKey = process.env.METABASE_API_KEY || "test_api_key";

  return {
    url,
    username,
    password,
    apiKey,
  };
}

/**
 * Validate configuration
 */
export function validateConfig(config: MetabaseConfig): void {
  if (!config.url) {
    throw new Error("Metabase URL is required");
  }

  // Validate URL format
  try {
    new URL(config.url);
  } catch (error) {
    throw new Error("Invalid Metabase URL format");
  }
}