export const messageBoardAbi = [
  'function message() view returns (string)',
  'function setMessage(string newMessage)',
  'event MessageUpdated(string previousMessage, string newMessage, address indexed updatedBy)',
] as const;
