using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

// An isolated oracle for the browser's bounded teaching model, not a course project.
static void Check(bool condition, string reason)
{
    if (!condition) throw new Exception(reason);
    Console.WriteLine("PASS: " + reason);
}

var first = new MethodAnimal(2);
var second = new MethodAnimal(4);
var alias = first;
alias.SetAge(7);
Check(first.GetAge() == 7 && second.GetAge() == 4, "setter follows alias, separate instance is unchanged");
Check(first.GetAge() == 7 && first.GetAge() == 7, "getter has no mutation");
var guarded = new GuardedAnimal();
var automatic = new AutoAnimal();
guarded.Age = -1;
automatic.Age = -1;
Check(guarded.Age == 2 && automatic.Age == -1, "auto-property loses the nonnegative guard");

await using var connection = new SqliteConnection("Data Source=:memory:");
await connection.OpenAsync();
var options = new DbContextOptionsBuilder<LabDb>().UseSqlite(connection).Options;
await using (var db = new LabDb(options))
{
    await using var command = connection.CreateCommand();
    command.CommandText = "SELECT COUNT(*) FROM sqlite_master WHERE name = 'Animals'";
    Check(Convert.ToInt64(await command.ExecuteScalarAsync()) == 0, "model and migration class alone create no table");
    await db.Database.MigrateAsync();
    Check(await db.Animals.CountAsync() == 0, "applying a migration creates an empty table");
    db.Keepers.Add(new Keeper { Id = 1, Name = "צוות המקלט" });
    await db.SaveChangesAsync();
    var animal = new Animal { Name = "נורי", KeeperId = 1 };
    db.Animals.Add(animal);
    Check(await db.Animals.CountAsync() == 0, "Add tracks without inserting a row");
    await db.SaveChangesAsync();
    Check(await db.Animals.CountAsync() == 1, "SaveChanges inserts a tracked entity");
    animal.Name = "נורי החדש";
    Check(await db.Animals.AsNoTracking().Select(a => a.Name).SingleAsync() == "נורי", "setter does not update the stored row");
    await db.SaveChangesAsync();
    Check(await db.Animals.AsNoTracking().Select(a => a.Name).SingleAsync() == "נורי החדש", "second SaveChanges updates the existing row");
    db.Animals.Add(new Animal { Name = "לונה" });
    await db.SaveChangesAsync();
}
await using (var fresh = new LabDb(options))
{
    var animal = await fresh.Animals.AsNoTracking().FirstAsync(a => a.Id == 1);
    Check(animal.KeeperId == 1 && animal.Keeper == null, "fresh no-tracking query has key but unloaded navigation");
}
await using (var fresh = new LabDb(options))
{
    var animal = await fresh.Animals.AsNoTracking().Include(a => a.Keeper).FirstAsync(a => a.Id == 1);
    Check(animal.Keeper?.Name == "צוות המקלט", "Include materializes the related keeper");
    var unassigned = await fresh.Animals.AsNoTracking().Include(a => a.Keeper).FirstAsync(a => a.Id == 2);
    Check(unassigned.KeeperId == null && unassigned.Keeper == null, "Include cannot invent an unassigned keeper");
}
Console.WriteLine("All C#/EF object-lab checks passed.");

public class MethodAnimal
{
    private int age;
    public MethodAnimal(int age) { this.age = age; }
    public int GetAge() { return age; }
    public void SetAge(int value) { age = value; }
}
public class GuardedAnimal
{
    private int age = 2;
    public int Age
    {
        get { return age; }
        set { if (value >= 0) { age = value; } }
    }
}
public class AutoAnimal { public int Age { get; set; } = 2; }
public class Animal
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int? KeeperId { get; set; }
    public Keeper? Keeper { get; set; }
}
public class Keeper
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
}
public class LabDb(DbContextOptions<LabDb> options) : DbContext(options)
{
    public DbSet<Animal> Animals => Set<Animal>();
    public DbSet<Keeper> Keepers => Set<Keeper>();
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Animal>().HasOne(a => a.Keeper).WithMany()
            .HasForeignKey(a => a.KeeperId).OnDelete(DeleteBehavior.Restrict);
    }
}
[DbContext(typeof(LabDb))]
[Migration("20261201000000_InitialLab")]
public class InitialLab : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable("Keepers", columns: table => new
        {
            Id = table.Column<int>(nullable: false).Annotation("Sqlite:Autoincrement", true),
            Name = table.Column<string>(nullable: false)
        }, constraints: table => table.PrimaryKey("PK_Keepers", x => x.Id));
        migrationBuilder.CreateTable("Animals", columns: table => new
        {
            Id = table.Column<int>(nullable: false).Annotation("Sqlite:Autoincrement", true),
            Name = table.Column<string>(nullable: false),
            KeeperId = table.Column<int>(nullable: true)
        }, constraints: table =>
        {
            table.PrimaryKey("PK_Animals", x => x.Id);
            table.ForeignKey("FK_Animals_Keepers_KeeperId", x => x.KeeperId, "Keepers", "Id", onDelete: ReferentialAction.Restrict);
        });
    }
}
