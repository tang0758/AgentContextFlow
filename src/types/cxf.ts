/**
 * Metadata for a tool call execution.
 */
export interface ToolMetadata {
  /** The name of the tool called. */
  readonly name: string;
  /** A summary of the tool's execution result. */
  readonly summary: string;
  /** Optional reference to the full raw output (e.g., file path or ID). */
  readonly raw_output_ref?: string;
}

/**
 * A message in the conversation history.
 */
export interface Message {
  /** The role of the message sender. */
  readonly role: 'user' | 'assistant' | 'system';
  /** The text content of the message. */
  readonly content: string;
  /** Optional metadata for any tools used during this turn. */
  readonly tools?: readonly ToolMetadata[];
}

/**
 * Context Transfer Format (CXF) root object.
 */
export interface CXF {
  /** The version of the CXF schema. */
  readonly version: string;
  /** Standard metadata for the transfer session. */
  readonly metadata: {
    /** The originating subagent or tool. */
    readonly source: string;
    /** ISO 8601 timestamp of when the context was captured. */
    readonly timestamp: string;
    /** Optional context topic. */
    readonly topic?: string;
  };
  /** The list of messages representing the conversation history. */
  readonly history: readonly Message[];
}
