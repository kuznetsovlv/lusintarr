export function average(values: number[]): number {
  return values.reduce((sum, value) => sum + value) / values.length;
}

export function findUser(users: any[], id: number) {
  return users.find((user) => user.id === id).name;
}
