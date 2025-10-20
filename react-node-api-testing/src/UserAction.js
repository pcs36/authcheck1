import { userAdd, userPrismaAdd } from './AuthService'

export function usersAction(image_path, user, history) {
    // console.log("image----1111-", image, user)
    return (dispatch) => {
        userAdd(image_path, user)
            .then((response) => {
                console.log("response-----", response)
                /* if (response.data.status === 200) {
                    saveTokenInLocalStorage(response.data.data[0]);
                    dispatch(loginConfirmedAction(response.data.data[0]));
                    dispatch(demoExamSubmitAction(response.data.demo_exam_submit)); // option close due to auto submit registered exam
                    utility.showSuccess(response.data.msg);
                    // history.replace('/dashboard');
                    
                    if (response.data.data[0].isFirstLoginAfterDemoExam == 0 ) {
                        history.replace('/dashboard');
                    } else {
                        console.log("login Else", response.data.data[0]);
                        history.replace({ pathname: "/demo-assessment-details", state: { exam_category_id: response.data.demoquestionscount[0].exam_category_id, student_status: response.data.demoquestionscount[0].student_status, student_id: response.data.demoquestionscount[0].student_id, assessmentName: response.data.demoquestionscount[0].headingmsg, assessmentName: response.data.demoquestionscount[0].headingmsg, subheading: response.data.demoquestionscount[0].subheading, exam_date: response.data.demoquestionscount[0].exam_date } })
                    }
                    

                } else if (response.data.status === 220) {
                    history.push('page-coming-soon');
                } else {
                    utility.showError(response.data.msg);
                    setTimeout(() => {
                        dispatch(loadingToggleAction(false));
                    }, 3000);

                } */
            })
            .catch((error) => {
                console.log('hello error', error.data);
                // const errorMessage = formatError(error.response.data);
                // utility.showError(errorMessage);
                // dispatch(loginFailedAction(errorMessage));
            });
    };
}



export function usersPrismaAction(image_path, user, history) {
    // console.log("image----usersPrismaAction-", image_path, user)
    return (dispatch) => {
        userPrismaAdd(image_path, user)
            .then((response) => {
                console.log("response-----", response)
                /* if (response.data.status === 200) {
                    saveTokenInLocalStorage(response.data.data[0]);
                    dispatch(loginConfirmedAction(response.data.data[0]));
                    dispatch(demoExamSubmitAction(response.data.demo_exam_submit)); // option close due to auto submit registered exam
                    utility.showSuccess(response.data.msg);
                    // history.replace('/dashboard');
                    
                    if (response.data.data[0].isFirstLoginAfterDemoExam == 0 ) {
                        history.replace('/dashboard');
                    } else {
                        console.log("login Else", response.data.data[0]);
                        history.replace({ pathname: "/demo-assessment-details", state: { exam_category_id: response.data.demoquestionscount[0].exam_category_id, student_status: response.data.demoquestionscount[0].student_status, student_id: response.data.demoquestionscount[0].student_id, assessmentName: response.data.demoquestionscount[0].headingmsg, assessmentName: response.data.demoquestionscount[0].headingmsg, subheading: response.data.demoquestionscount[0].subheading, exam_date: response.data.demoquestionscount[0].exam_date } })
                    }
                    

                } else if (response.data.status === 220) {
                    history.push('page-coming-soon');
                } else {
                    utility.showError(response.data.msg);
                    setTimeout(() => {
                        dispatch(loadingToggleAction(false));
                    }, 3000);

                } */
            })
            .catch((error) => {
                console.log('hello error', error.data);
                // const errorMessage = formatError(error.response.data);
                // utility.showError(errorMessage);
                // dispatch(loginFailedAction(errorMessage));
            });
    };
}