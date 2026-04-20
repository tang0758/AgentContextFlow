import { CXF } from '../types/cxf.js';

/**
 * Base interface for all AI context adapters.
 * Each adapter handles conversion between a specific AI's format and CXF.
 */
export interface BaseAdapter {
  /**
   * Name of the adapter (e.g., 'Claude', 'Gemini')
   */
  readonly name: string;

  /**
   * Converts from source raw data (string/JSON) to the universal CXF format.
   * @param rawData The raw export data from the source AI.
   */
  toCXF(rawData: string): CXF;

  /**
   * Detects if this adapter can handle the given raw data.
   * @param rawData The raw export data from the source AI.
   */
  canHandle(rawData: string): boolean;

  /**
   * Converts from CXF to the target AI's specific format.
   * @param cxf The universal context exchange format data.
   * @returns A string representing the target format (e.g., Markdown or JSON).
   */
  fromCXF(cxf: CXF): string;
}
