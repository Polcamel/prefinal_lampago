module.exports = (sequelize, DataTypes) => {
    const Students = sequelizelize.define("Students",{
       student_id: {
            type: DataTypes.int,
            allowNull: false
        },
        fullname:{
            type: DataTypes.STRING,
            allowNull: false
        },
        email:{
            type: DataTypes.STRING,
            allowNull: false
        }
    })
    Students.associate = (models) => {
    Students.hasAny(Students)
    }
    return Students
}