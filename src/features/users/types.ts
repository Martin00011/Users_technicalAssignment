
export type UserAddressT = {
    street: string,
    suite: string,
    city: string,
    zipcode: string,
    geo: {
        lat: string,
        lng: string
    }
}

export type UserCompanyT = {
    name: string,
    catchPhrase: string,
    bs: string
}

export type UserT = {
    id: string,
    name: string,
    username: string,
    email: string,
    address: UserAddressT,
    phone: string,
    website: string,
    company: UserCompanyT
}


export type FormFieldsT = {
    name: string
    username: string;
    email: string;
    street: string;
    suite: string;
    city: string
    phone: string,
    website: string,
    companyName: string,
};