export const FormFields=[
    {
        heading:"Full Name",
        isRequired:true,
        text:"Enter your full name.",
        key:"fullName",
        step:1,
        type:"input"
    },
    {
        heading:"Email Address",
        key:"email",
        isRequired:true,
        text:"Enter your email.",
        step:1,
        type:"email"
    },
    {
        heading:"Role",
        key:"role",
        isRequired:true,
        text:"Select role",
        options:["Developer", "Designer", "Manager"],
        step:2,
        type:"select"
    },
    {
        heading:"Accept Terms & Conditions",
        key:"tandc",
        isRequired:true,
        text:"Terms & Conditions",
        step:2,
        type:"check"
    },
]

export const NumberOfSteps =2