#include "../driver.h"

int	ft_is_sort(int *tab, int length, int (*f)(int, int));

static int	cmp(int a, int b)
{
	return ((a > b) - (a < b));
}

static void	check(const char *label, int *t, int n)
{
	printf("%s: %d\n", label, ft_is_sort(t, n, cmp));
}

int	main(int argc, char **argv)
{
	if (argc > 1)
	{
		int	*t = malloc(sizeof(int) * (argc - 1));

		for (int i = 1; i < argc; i++)
			t[i - 1] = atoi(argv[i]);
		check("arguments", t, argc - 1);
		free(t);
		return (0);
	}
	check("1 2 2 5", (int []){1, 2, 2, 5}, 4);
	check("5 3 3 1", (int []){5, 3, 3, 1}, 4);
	check("1 3 2", (int []){1, 3, 2}, 3);
	check("7 7 7", (int []){7, 7, 7}, 3);
	check("one element", (int []){4}, 1);
	check("empty", (int []){0}, 0);
	return (0);
}
