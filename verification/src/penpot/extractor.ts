export interface DesignBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DesignElement {
  uxId: string;
  penpotObjectId: string;
  bounds: DesignBounds;
  styles?: Record<string, string | number>;
}

/**
 * Extract and normalize design elements from Penpot Cloud data.
 * Implement after confirming the available MCP/API response schemas.
 */
export async function extractDesignElements(
  _document: unknown
): Promise<DesignElement[]> {
  throw new Error('Penpot extraction is not implemented yet.');
}
