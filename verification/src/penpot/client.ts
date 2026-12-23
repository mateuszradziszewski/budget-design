/**
 * Common interface for Penpot Cloud data access.
 * Implement MCP and REST adapters behind this interface.
 */
export interface PenpotClient {
  getDocument(fileId: string): Promise<unknown>;
  getFrameExport(fileId: string, frameId: string): Promise<Uint8Array>;
}
