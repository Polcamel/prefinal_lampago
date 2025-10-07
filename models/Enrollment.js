module.exports = (sequelize, DataTypes) => {
    const Enrollment = sequelizelize.define("Enrollment",{
        enrollment_id: {
            type: DataTypes.int,
            allowNull: false
        },
        student_id:{
            type: DataTypes.int,
            allowNull: false
        },
        course_id:{
            type: DataTypes.int,
            allowNull: false
        },
        enrollment_date:{
            type: DataTypes.date,
            allowNull: false
        },
        status:{
            type: DataTypes.string,
            allowNull: false
        }
    })
    Enrollment.associate = (models) => {
    Enrollment.hasAny(Enrollment)
    }
    return Enrollment
}