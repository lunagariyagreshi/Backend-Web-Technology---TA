import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    // for forget password

    @Column({ type: 'varchar', length: 255, nullable: true })
resetPasswordToken: string | null;

@Column({ type: 'datetime', nullable: true })
resetPasswordExpires: Date | null;
}