import { CXF } from '../types/cxf.js';
import { BaseAdapter } from './base.js';

/**
 * Adapter for the universal CXF JSON format itself.
 * Allows reading already converted CXF files as input.
 */
export class CxfAdapter implements BaseAdapter {
  readonly name = 'CXF';

  canHandle(rawData: string): boolean {
    try {
      const data = JSON.parse(rawData);
      return data.version !== undefined && data.history !== undefined && Array.isArray(data.history);
    } catch {
      return false;
    }
  }

  toCXF(rawData: string): CXF {
    return JSON.parse(rawData) as CXF;
  }

  fromCXF(cxf: CXF): string {
    return JSON.stringify(cxf, null, 2);
  }
}
