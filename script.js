function getconfirmation() {
                var result = confirm("Are you sure you want to proceed?");
                if (result==true) {
                    document.write("User wants to proceed!");
                } else {
                    document.write("User does not want to proceed!");
                    return false;
                }
            }