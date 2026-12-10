import initialData from "./data/data.json" with { type: "json" };
import columns from "./data/columns.json" with { type: "json" };
import formOptions from "./data/formOptions.json" with { type: "json" };

// One array is the source of truth for both the Form callback and the Table.
const appState = {
    data: [...initialData]
};

const form = new window.ks.jsonToDom.form.class.Form({
    columns,
    options: formOptions,
    actions: {
        onSubmit: (businessObject) => {
            console.log("businessObject : ", businessObject);

            const formData = new FormData(document.forms[0]); // [0.6.5]
            const data = Object.fromEntries(formData.entries()); // [0.6.5]

            console.log(data);

        },
        onCancel: () => {
            document.getElementById("submit-result").textContent = "Form reset.";
        }
    }
});

form.render({
    targetContainerId: "form-container",
    type: "simple"
});