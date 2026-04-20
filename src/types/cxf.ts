export interface ToolMetadata {
  name: string;
  summary: string;
  raw_output_ref?: string;
}

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  tools?: ToolMetadata[];
}

export interface CXF {
  version: string;
  metadata: {
    source: string;
    timestamp: string;
    topic?: string;
  };
  history: Message[];
}
