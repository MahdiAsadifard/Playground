export interface ImmkvObject <T = Array<Record<string, unknown>>> {
    name: string;
    object: T
}