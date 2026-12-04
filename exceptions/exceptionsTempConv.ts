type TemperatureUnits = "F" | "C" | "K";

class Temperatures {
    unit: TemperatureUnits;
    value: number;

    constructor(unit: TemperatureUnits, value: number) {
        this.unit = unit;
        this.value = value;
    }

    convertTo(u: TemperatureUnits): number {
        if (this.unit === u) {
            return this.value;
        }

        let celsius: number;
        if (this.unit === "C") {
            celsius = this.value;
        } else if (this.unit === "F") {
            celsius = (this.value - 32) * (5 / 9);
        } else {
            celsius = this.value - 273.15;
        }

        if (celsius <= -273.15) {
            throw new RangeError(`Köbi, This ${celsius} °C  Tempreture is 2 Low. Not Posible... BUDDY!`)
        }

        if (u === "C") {
            return celsius;
        } else if (u === "F") {
            return celsius * 1.8 + 32;
        } else {
            return celsius + 273.15;
        }
    }
}