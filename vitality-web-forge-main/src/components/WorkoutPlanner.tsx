
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: string;
  duration?: string;
}

const WorkoutPlanner: React.FC = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState<number>(3);
  const [reps, setReps] = useState<number>(10);
  const [weight, setWeight] = useState<string>('');
  const [duration, setDuration] = useState<string>('');
  const [exerciseType, setExerciseType] = useState<string>('strength');
  const { toast } = useToast();

  const handleAddExercise = () => {
    if (!exerciseName) {
      toast({
        title: "Error",
        description: "Please enter an exercise name",
        variant: "destructive",
      });
      return;
    }

    const newExercise: Exercise = {
      id: Date.now().toString(),
      name: exerciseName,
      sets,
      reps,
      weight: exerciseType === 'cardio' ? '' : weight,
    };

    if (exerciseType === 'cardio') {
      newExercise.duration = duration;
    }

    setExercises([...exercises, newExercise]);
    setExerciseName('');
    setWeight('');
    setDuration('');
    
    toast({
      title: "Exercise Added",
      description: `${exerciseName} has been added to your workout plan.`,
    });
  };

  const handleRemoveExercise = (id: string) => {
    setExercises(exercises.filter((exercise) => exercise.id !== id));
  };

  const handleSaveWorkout = () => {
    toast({
      title: "Workout Saved",
      description: "Your workout has been saved successfully.",
    });
  };

  return (
    <section className="section-padding bg-muted" id="planner">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Workout Planner</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create your personalized workout plan by adding exercises, sets, reps, and weights.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Exercise Input Form */}
          <Card className="card-shadow">
            <CardHeader>
              <CardTitle>Add New Exercise</CardTitle>
              <CardDescription>Fill in the details to add an exercise to your plan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="exerciseType">Exercise Type</Label>
                <Select 
                  value={exerciseType} 
                  onValueChange={setExerciseType}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select exercise type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="strength">Strength Training</SelectItem>
                    <SelectItem value="cardio">Cardio</SelectItem>
                    <SelectItem value="flexibility">Flexibility</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="exerciseName">Exercise Name</Label>
                <Input 
                  id="exerciseName" 
                  value={exerciseName} 
                  onChange={(e) => setExerciseName(e.target.value)} 
                  placeholder="e.g., Barbell Squat, Treadmill Run"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sets">Sets</Label>
                  <Input 
                    id="sets" 
                    type="number"
                    min="1" 
                    value={sets} 
                    onChange={(e) => setSets(parseInt(e.target.value))} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reps">Reps</Label>
                  <Input 
                    id="reps" 
                    type="number" 
                    min="1"
                    value={reps} 
                    onChange={(e) => setReps(parseInt(e.target.value))} 
                  />
                </div>
              </div>

              {exerciseType === 'cardio' ? (
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input 
                    id="duration" 
                    value={duration} 
                    onChange={(e) => setDuration(e.target.value)} 
                    placeholder="e.g., 20"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg/lbs)</Label>
                  <Input 
                    id="weight" 
                    value={weight} 
                    onChange={(e) => setWeight(e.target.value)} 
                    placeholder="e.g., 50kg, 100lbs"
                  />
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={handleAddExercise}>Add Exercise</Button>
            </CardFooter>
          </Card>

          {/* Workout Plan Display */}
          <Card className="card-shadow">
            <CardHeader>
              <CardTitle>Your Workout Plan</CardTitle>
              <CardDescription>
                {exercises.length === 0 
                  ? "Start adding exercises to create your workout plan" 
                  : `You have ${exercises.length} exercise${exercises.length === 1 ? '' : 's'} in your plan`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {exercises.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No exercises added yet. Use the form to add exercises to your workout.
                </div>
              ) : (
                <div className="space-y-4">
                  {exercises.map((exercise) => (
                    <div 
                      key={exercise.id} 
                      className="flex items-center justify-between p-3 bg-secondary rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{exercise.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {exercise.sets} sets × {exercise.reps} reps
                          {exercise.weight && ` • ${exercise.weight}`}
                          {exercise.duration && ` • ${exercise.duration} mins`}
                        </p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleRemoveExercise(exercise.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                disabled={exercises.length === 0}
                onClick={handleSaveWorkout}
              >
                Save Workout
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WorkoutPlanner;
