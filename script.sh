echo "its print statement"
echo "$(whoami)"
echo "$(pwd)"
name="random"

echo "Good Morning $(date)"
echo "write first number"
read first_number
echo "write 2nd number"
read second_number
echo "sum is $((first_number+$second_number))"

echo "touch $(date)"
ls

echo "enter your name"
read name
echo "hello $name"

for i in 1 2 3 4 5
do
echo "$i"
done
