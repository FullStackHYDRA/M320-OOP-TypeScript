type Pair<K, V> = {
    Key: K;
    Value: V;
}

class Store<K, V> {
    private emolStore: Pair<K, V>[] = [];

    get(k: K): V {
        const foundPair = this.emolStore.find((pair) => pair.Key == k)?.Value;
        if (foundPair) {
            return foundPair;
        }
        throw new Error("Nothing found Köbbi. Get Good Köbi");

    }
}