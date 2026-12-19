#include "../driver.h"

int	ft_strlen(char *str);

int	main(int argc, char **argv)
{
	INPUTS("hello", "", "a longer sentence with spaces");
	for (int i = 0; i < n_in; i++)
	{
		int	got = ft_strlen(in[i]);

		show(in[i]);
		printf(" -> %d (strlen %zu, %s)\n", got, strlen(in[i]), verdict((size_t)got == strlen(in[i])));
	}
	return (0);
}
