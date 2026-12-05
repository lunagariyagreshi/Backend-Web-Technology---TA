import {
    Entity,
    PrimaryGeneratedColumn,
    Column
} from 'typeorm';

@Entity('students')
export class Student {

    @PrimaryGeneratedColumn()
    StudentID: number;

    @Column({ length: 100 })
    StudentName: string;

    @Column()
    StudentAge: number;

    @Column({ length: 10 })
    StudentGender: string;

    @Column({ unique: true, length: 20 })
    StudentRollNo: string;

    @Column()
    StudentSemester: number;
}