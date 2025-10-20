import axios from 'axios';

/* export function userAdd(image, user) {
    return axios({
        url: 'http://localhost:8300/api/v1/users',
        method: "GET",
        headers: {
            ContentType: "application/json",
        },
       
    });
} */

export function userAdd(image_path, user) {
    console.log("user------", user)
    /* const postData = {
        image_path, 
        data: user
    };
 */

    const formData = new FormData();
    image_path.forEach((file, index) => {
        formData.append('image', file); // 'images' is the key, adjust in backend if needed
    });
    // formData.append('image', image_path);
    formData.append('user', JSON.stringify(user));
    console.log("FormData------", FormData)
    return axios({
        url: 'http://localhost:8300/api/v1/users/adduser',
        method: "POST",

        data: formData,
    });
}

/* image showing as file, but when we in broser, image showing playload as image = (binary) */

export function userPrismaAdd(image_path, user) {
    /* const postData = {
        image_path, 
        data: user
    };
 */

    const formData = new FormData();
    image_path.forEach((file, index) => {
        formData.append('image', file); // 'images' is the key, adjust in backend if needed
    });
    // formData.append('image', image_path);
    formData.append('user', JSON.stringify(user));
    // console.log("FormData------", formData)
    return axios({
        url: 'http://localhost:8300/api/v1/prismausers/prismaadduserwithfile',
        method: "POST",

        data: formData,
    });
}
