export function personUpdate(person) {
    const updatedPerson = { ...person };

    if (updatedPerson.gender === 'female') {
        delete updatedPerson.age;
    } else if (updatedPerson.gender === 'male') {
        if (!updatedPerson.hasOwnProperty('income')) {
            updatedPerson.income = 100000;
        }
    }

    return updatedPerson;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const fieldSet = new Set();

    [obj1, obj2, obj3].forEach((obj) => {
        if (obj && typeof obj === 'object') {
            Object.keys(obj).forEach((key) => fieldSet.add(key));
        }
    });

    return Array.from(fieldSet).sort();
}

export function objectClone(obj, count) {
    const clones = [];

    const deepClone = (original) => {
        if (original === null || typeof original !== 'object') {
            return original;
        }

        if (original instanceof Date) {
            return new Date(original.getTime());
        }

        if (Array.isArray(original)) {
            return original.map((item) => deepClone(item));
        }

        const cloned = {};
        for (let key in original) {
            if (original.hasOwnProperty(key)) {
                cloned[key] = deepClone(original[key]);
            }
        }
        return cloned;
    };

    for (let i = 0; i < count; i++) {
        const clone = deepClone(obj);
        clone.id = i;
        clones.push(clone);
    }

    return clones;
}
