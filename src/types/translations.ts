export type TTranslations = {
    logo: string;
    home: {
        hero: {
            title: string;
            description: string;
            orderNow: string;
            learnMore: string;
        };
        bestSeller: {
            checkOut: string;
            OurBestSellers: string;
        };
        about: {
            title: string;
            subtitle: string;
            descriptions: {
                one: string;
                two: string;
                three: string;
            };
        };
        contact: {
            "Don'tHesitate": string;
            contactUs: string;
        };
    };
    navbar: {
        home: string;
        about: string;
        menu: string;
        contact: string;
        login: string;
        register: string;
        signOut: string;
        profile: string;
        admin: string;
    };
    checkoutForm: {
        checkOut: string,
        phone: {
            label: string,
            placeholder: string
        },
        address: {
            label: string,
            placeholder: string
        },
        postalCode: {
            label: string,
            placeholder: string
        },
        city: {
            label: string,
            placeholder: string
        },
        country: {
            label: string,
            placeholder: string
        },
        buttonPay: string
    },
    cartItems: {
        size: string,
        extras: string,
        subtotal: string,
        delivery: string,
        total: string,
        noProducts: string
    },
    auth: {
        login: {
            title: string;
            name: {
                label: string;
                placeholder: string;
            };
            email: {
                label: string;
                placeholder: string;
            };
            password: {
                label: string;
                placeholder: string;
            };
            submit: string;
            authPrompt: {
                message: string;
                signUpLinkText: string;
            };
        };
        signUp: {
            title: string;
            name: {
                label: string;
                placeholder: string;
            };
            email: {
                label: string;
                placeholder: string;
            };
            password: {
                label: string;
                placeholder: string;
            };
            confirmPassword: {
                label: string;
                placeholder: string;
            };
            submit: string;
            authPrompt: {
                message: string;
                loginLinkText: string;
            };
        };
    };
    validation: {
        nameRequired: string;
        validEmail: string;
        passwordMinLength: string;
        passwordMaxLength: string;
        confirmPasswordRequired: string;
        passwordMismatch: string;
    };
    menuItem: {
        addToCart: string;
    };
    messages: {
        userNotFound: string;
        incorrectPassword: string;
        loginSuccessful: string;
        unexpectedError: string;
        userAlreadyExists: string;
        accountCreated: string;
        updateProfileSuccess: string;
        categoryAdded: string;
        updateCategorySuccess: string;
        deleteCategorySuccess: string;
        productAdded: string;
        updateProductSuccess: string;
        deleteProductSuccess: string;
        updateUserSuccess: string;
        deleteUserSuccess: string;
    };
    cart: {
        title: string;
        noItemsInCart: string;
    };
    profile: {
        title: string;
        form: {
            name: {
                label: string;
                placeholder: string;
            };
            email: {
                label: string;
                placeholder: string;
            };
            phone: {
                label: string;
                placeholder: string;
                validation: {
                    required: string;
                    invalid: string;
                };
            };
            address: {
                label: string;
                placeholder: string;
                validation: {
                    required: string;
                };
            };
            postalCode: {
                label: string;
                placeholder: string;
                validation: {
                    required: string;
                    invalid: string;
                };
            };
            city: {
                label: string;
                placeholder: string;
                validation: {
                    required: string;
                };
            };
            country: {
                label: string;
                placeholder: string;
                validation: {
                    required: string;
                };
            };
        };
    };
    admin: {
        tabs: {
            profile: string;
            categories: string;
            menuItems: string;
            users: string;
            orders: string;
        };
        categories: {
            form: {
                editName: string;
                name: {
                    label: string;
                    placeholder: string;
                    validation: {
                        required: string;
                    };
                };
            };
        };
        "menu-items": {
            addItemSize: string;
            createNewMenuItem: string;
            addExtraItem: string;
            menuOption: {
                name: string;
                extraPrice: string;
            };
            form: {
                name: {
                    label: string;
                    placeholder: string;
                    validation: {
                        required: string;
                    };
                };
                description: {
                    label: string;
                    placeholder: string;
                    validation: {
                        required: string;
                    };
                };
                basePrice: {
                    label: string;
                    placeholder: string;
                    validation: {
                        required: string;
                    };
                };
                category: {
                    validation: {
                        required: string;
                    };
                };
                image: {
                    validation: {
                        required: string;
                    };
                };
            };
        };
    };
    category: string;
    save: string;
    edit: string;
    delete: string;
    cancel: string;
    sizes: string;
    extrasIngredients: string;
    create: string;
    copyRight: string;
    noProductsFound: string;
    noCategoriesFound: string
};








// type TField = {
//     label: string;
//     placeholder: string;
//     // validation?: {
//     //     required: string;
//     //     invalid?: string;
//     // };
// };