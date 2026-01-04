import studentModel from "./student.model.js";
export const addStudent = async (req, res) => {
    try {
        const { name, age, place, Std } = req.body;
        if (!name && !age) {
            res.status(400).json({
                message: "Name and pin is requied!"
            })

        }
        const newStudent = new studentModel({
            StudentName: name,
            age: age,
            Std: Std,
            place: place
        });
        await newStudent.save();

        return res.status(200).json({
            success: true,
            message: "the Student add succefully!",
            result: newStudent
        })


    } catch (err) {
        res.status(500).json({
            message: "Error adding student",
            error: err.message

        })
    }
}


export const updateStudent = async (req, res) => {
    try {
        const StudentID = req.params.id;
        console.log(StudentID)
        const { name, age, std, place } = req.body;
        console.log(req.body);
        const updateData = await studentModel.findByIdAndUpdate(
            StudentID,
            {
                StudentName: name,
                age: age,
                std: std,
                place: place

            }, {
            new: true
        }
        )
        if (!updateData) {
            return res.status(404).json({
                success: false,
                message: "the data is not update!",

            })
        }
        console.log(updateData)
        return res.status(200).json({
            success: true,
            message: "The Data Update Succefull!",
            result: updateData
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!"
        })

    }

}



export const removeStudent = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "StudentName ID is required"
            });
        }

        const deletedStudent = await studentModel.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            data: deletedStudent
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};

export const getStudent = async (req, res) => {
    try {
        const student = await studentModel.find();
        return res.status(200).json({
            success: true,
            message: "data get successfully!",
            Data: student
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server Error!"
        })
    }
}
