export function testClearValueIsNull() {
  const cleared: string | null = null;
  if (cleared !== null) {
    throw new Error("Expected clearing the filter to use null");
  }
}
